Lead ruling for round 4 on sign lettering. signs.json.gz has no screen for personal names, and my ruling was: business names only, never a person's name. Add a screen in medford_walk/signs.py with a test:
- Drop any name that carries a personal title or credential (Dr., DMD, DDS, MD, Esq., Atty and the like), for example "Dr. Isabelle Jaillet, DMD".
- Drop any name that is only a person's given name and surname with nothing else.
- A trade name that contains a name (for example "Bob's Italian Foods", "Maria Fabiano Realty", a named library or hall) stays: it is what the storefront itself is called.
- A dropped record keeps a plain board. Record the count dropped in the file's "about" text.
