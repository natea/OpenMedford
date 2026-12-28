"""The sign-board name screen: business names only, never a person's name (medford_walk.signs.personal)."""
import unittest

from medford_walk.signs import personal


class PersonalNames(unittest.TestCase):
    def test_title_or_credential_is_dropped(self):
        for name in ("Dr. Isabelle Jaillet, DMD", "Jane Roe, Esq.", "Atty. John Smith", "Dr Smith", "Roe Smith DDS",
                     "Pat Lee, MD", "Kim Park, Ph.D."):
            self.assertTrue(personal(name), name)

    def test_given_name_and_surname_only_is_dropped(self):
        for name in ("Maria Fabiano", "John Smith", "Mary Ann Lee"):
            self.assertEqual(personal(name), "given name and surname only", name)
        self.assertTrue(personal("Kowalski Brennan", "amenity=dentist"))

    def test_trade_names_stay(self):
        for name, tag in (("Bob's Italian Foods", "amenity=restaurant"), ("Maria Fabiano Realty", "office=estate_agent"),
                          ("Edwin Ginn Library", "amenity=library"), ("James Joseph Salon", "shop=hairdresser"),
                          ("Tisch Library", "amenity=library"), ("Paul", "shop=bakery"), ("Ebisuya", "amenity=restaurant"),
                          ("Blue Fuji", "amenity=restaurant"), ("Brooks Law", "office=lawyer"), ("Gentle Dental", "amenity=dentist"),
                          ("Medford City Hall", "amenity=townhall"), ("Moreno Barber Shop", "shop=hairdresser"),
                          ("Middlesex Federal Savings", "amenity=bank"), ("Snappy Patty's", "amenity=restaurant"),
                          ("Thompson Realty", "office=estate_agent"), ("Element Dental", "amenity=dentist")):
            self.assertIsNone(personal(name, tag), name)


if __name__ == "__main__":
    unittest.main()
