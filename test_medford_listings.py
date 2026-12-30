"""The listings spike sends nothing beyond its cap, keeps no contacts and matches addresses as the assessor writes them."""
import datetime as dt
import tempfile
import unittest
from pathlib import Path

from medford import listings

NOW = dt.datetime(2026, 12, 29, 12, 0, tzinfo=dt.timezone.utc)


def listing(line1, line2=None, **more):
    return {"id": line1, "formattedAddress": f"{line1}, Medford, MA 02155", "addressLine1": line1, "addressLine2": line2,
            "latitude": 42.42, "longitude": -71.11, "price": 1, "status": "Active",
            "listingAgent": {"name": "A Person", "phone": "6175550100"}, "history": {}, **more}


class Keys(unittest.TestCase):
    def test_street_key_reads_both_spellings(self):
        for text, want in (
            ("222 MYSTIC AV", ("222", "MYSTIC AV")),
            ("222 Mystic Ave", ("222", "MYSTIC AV")),
            ("3920 MYSTIC VLLY PY #602", ("3920", "MYSTIC VLLY PY")),
            ("3920 Mystic Valley Pkwy, Apt 602", ("3920", "MYSTIC VLLY PY")),
            ("100 Station Landing Unit 1010", ("100", "STATION LNDG")),
            ("61  BELLE AV", ("61", "BELLE AV")),
            ("12-14 Main St", ("12", "MAIN ST")),
            ("12A Main Street", ("12", "MAIN ST")),
            ("157 4th St, Unit 1", ("157", "FOURTH ST")),
        ):
            self.assertEqual(listings.street_key(text), want, text)
        self.assertIsNone(listings.street_key("MYSTIC AV"))

    def test_match_keeps_no_contacts_and_says_when_nothing_matches(self):
        index = {("222", "MYSTIC AV"): [{"loc_id": "F_1"}], ("100", "STATION LNDG"): [{"loc_id": "F_2"}, {"loc_id": "F_2"}]}
        rows = listings.match([listing("222 Mystic Ave"), listing("100 Station Lndg", "Apt 1010"), listing("1 Nowhere Rd")], index)
        self.assertEqual([row["match"] for row in rows], ["one parcel", "one parcel", "none"])
        self.assertEqual(rows[1]["unit"], "1010")
        self.assertEqual(rows[1]["assessor_rows"], 2)
        for row in rows:
            self.assertNotIn("listingAgent", row)
            self.assertNotIn("history", row)

    def test_assessor_table_has_the_addresses(self):
        index = listings.assessor_index()
        self.assertIn(("222", "MYSTIC AV"), index)
        self.assertGreater(len(index[("3920", "MYSTIC VLLY PY")]), 1)


class Spending(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.dir.cleanup)
        self.store = Path(self.dir.name)
        self.sent = []

    def sender(self, rows=3, total="3"):
        def send(url, key):
            self.sent.append(url)
            return [listing(f"{n} Main St") for n in range(rows)], total
        return send

    def fetch(self, ledger, **more):
        return listings.fetch(list(listings.KINDS), NOW, "k", ledger, store=self.store, say=lambda text: None, **more)

    def test_a_whole_city_pull_is_two_requests_and_is_not_repeated(self):
        ledger = listings.Ledger(self.store / "ledger.json")
        self.fetch(ledger, sender=self.sender())
        self.assertEqual(len(self.sent), 2)
        self.assertIn("city=Medford&state=MA&status=Active&limit=500", self.sent[0])
        self.fetch(ledger, sender=self.sender())
        self.assertEqual(len(self.sent), 2, "a pull under a week old is not sent again")
        self.assertEqual(listings.Ledger(self.store / "ledger.json").sent("2026-12"), 2)

    def test_more_pages_are_not_read_unless_asked(self):
        ledger = listings.Ledger(self.store / "ledger.json")
        self.fetch(ledger, sender=self.sender(rows=500, total="900"))
        self.assertEqual(len(self.sent), 2)

    def test_the_cap_stops_before_sending(self):
        ledger = listings.Ledger(self.store / "ledger.json", cap=1)
        with self.assertRaises(SystemExit):
            self.fetch(ledger, sender=self.sender())
        self.assertEqual(len(self.sent), 1)
        with self.assertRaises(SystemExit):
            self.fetch(listings.Ledger(self.store / "ledger.json", cap=1), sender=self.sender(), again=True)
        self.assertEqual(len(self.sent), 1)

    def test_key_is_read_from_dotenv(self):
        env = self.store / ".env"
        env.write_text("OTHER=1\nRENTCAST_API_KEY='abc'\n")
        self.assertEqual(listings.api_key({}, env), "abc")
        self.assertEqual(listings.api_key({}, self.store / "none"), "")


if __name__ == "__main__":
    unittest.main()
