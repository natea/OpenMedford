// The City of Medford's kerbside collection street lists, row by row as the City prints them.
//
// Source: City of Medford, "Recycling - by street" (https://www.medfordma.org/for-residents/recycling/street-lists),
// from the owner's saved copy of the page of 2026-12-28. The page shows sixteen lists as pictures of tables; fourteen
// are images the City dated July 2013, one (M) is newer and undated. Transcribed by eye on 2026-12-28 by two independent reads, which agreed on every code and differed on two spellings, settled against the picture.
// The City's spellings are kept, slips included ("Dainels St", "Sheman St", "Wegdemere Rd", "Yoemans Ave", "Commerical St").
//
// Each row is "street as printed|code". A code is B or G for the recycling lid (Blue or Green week), then the day:
// M, T, W, TH or F. A street the City splits by stretch or house number has one row per part, with the part in
// brackets. A row with no code or with words in place of a code is kept as printed. waste.mjs decides which rows
// give a street a day.
export const STREET_LISTS = `
# List A
Abbott St.|BM
Adam Circle|GT
Adams Place|BF
Adams Street|GTH
Alan Dale Road|BW
Albion St (East of Medford St)|BF
Albion St (West of Medford St)|GF
Alden Lane|GW
Alexander Ave|BF
Alfred St|GF
Alfred Terrace|GF
Allen Court|BT
Allston Court|BW
Allston St|BW
Allston Terrace|BW
Almont Court|BT
Almont Street|BT
Alto Drive|BW
Amaranth Ave|GM
Ames St|BT
Amherst St|GF
Andover St|GF
Andrews St|BT
Apache Trail|BW
Aquavia Road|BT
Arden Road|GW
Arlington St|GTH
Ash Street|BT
Ashcroft Road|GW
Ashland Place|BT
Ashland Street|BT
Auburn St (North of River)|BW
Auburn St (South of River)|BTH
Austin Rd|BW
# List B
Badger Rd|GW
Bailey St|BT
Barbara Lane|GW
Barbara Rd|BW
Barnard Rd|BW
Barrett St|BT
Baxter St|BT
Baxter Terrace|BW
Beech St|BT
Belle Ave|GT
Bellevue Place|GF
Bellevue St|GTH
Bellevue Terrace|GF
Benham St|BTH
Benjamin Cr|BM
Benmor St|GT
Bennett Place|BF
Bennett St|BF
Benton Rd|GF
Berwick Rd|GF
Billings Ave|BF
Blaisdell Rd|GW
Blake St|BM
Blakeley Rd|GW
Bonner Ave|BF
Boston Ave|GTH
Bow St|BF
Bowdoin St|GF
Bowen Ave|BF
Bowen St|GT
Bowers St|GTH
Boylston St|BW
Boynton Rd|GW
Brackett St|BT
Bradbury Ave|BM
Bradford Ave|GF
Bradlee Rd|GW
Bradshaw St|BM
Braemore Rd|BF
Brainard Ave|BM
Brewster Rd|GW
Bristol Rd|GF
Brogan Rd|BT
Brookings St|BTH
Brooks Lane|GW
Brooks Park|BF
Brooks St|BW
Brookside Blvd|BT
Brookside Pkwy|BT
Burbank Rd|GW
Burget Ave|BTH
Burnside St|GM
Bussell Rd|BW
Butler St|BT
Buzzell Lane|GF
# List C
Canal St (North of tracks)|BW
Canal St (South of Tracks)|GTH
Capen St|GTH
Capen St East|GTH
Carberry St|BT
Carney St|GM
Carolina St|BM
Cedar Cliff Terr|GT
Cedar Rd|GW
Cedar Rd Ext (Nanthaniel to Lund)|GT
Central Ave|GM
Century St|BW
Century St Ext|BW
Chandler Rd|BW
Chardon Rd|BW
Charlemont Rd|GW
Charles St|GM
Charlton St|GF
Charnwood Rd|BTH
Cherry Ct|BT
Cherry St|BT
Chester Ave|BTH
Chestnut St|BT
Chipman St|GM
Circuit Rd|GW
Circuit St|GTH
Clark St|BTH
Clark St Ext|BTH
Clayton Ave|GF
Clematis Rd|GT
Cleveland St|GT
Clewley Rd|BW
Clifton St|GW
Cobb St|GT
Codding Ave|BF
Colby St|GF
College Ave (North of George)|GF
College Ave (South of George)|BTH
Collings Circle|BW
Columbia Rd|BF
Commerical St (Commercial only)|
Congress Ave|BF
Cook Circle|GW
Coolidge Rd|GTH
Cooper St|BM
Corey St|BTH
Corinne Rd|BW
Cottage St|BW
Cotting St|BTH
Court St|BT
Craddock Ave|BM
Crane St|BT
Crescent St|BF
Crest Rd|GW
Crocker Rd|GW
Cross St|BM
Crowley Rd|BTH
Cudworth St|BM
Cummings St|BM
Curtis St|BTH
Cushing St|BM
Cypress Rd|BT
# List D
Daly Rd|BW
Damon Rd|GW
Dainels St|BM
Dartmouth St|GF
Dearborn St|BTH
Dell Ave|GT
Dexter St|BF
Dianne Rd|BW
Doane Rd|GT
Doble Ave|BF
Doonan St|GT
Douglas Rd|BTH
Dover St|BW
Draper St|BT
Dudley St|GM
Dunbar Ave|GM
Dutton Circle|GW
Dwyer Circle|BTH
# List E
Earl Ave|GT
Earl Terrace|GT
Early Ave|BT
East Albion St|BF
East Border Circle|GT
East Border Rd|GT
Eastman St|GTH
Edison Ave|GTH
Edward Place|BF
Edward St|BF
Eighth St (Commerical Only)|
Eliot St|BF
Ellis Ave|BF
Ellsworth St|GT
Elm St|BT
Elsmere Terrace|BF
Emerald St|GM
Emerson St|BTH
Emery St|GTH
Emile Circle|GT
Englehutt Rd|BT
Essex St|BW
Eugene Rd|BW
Evans St|GM
Everett St|BT
Everlyn Ave|GT
Exchange Ave|BF
Exeter St|GF
# List F
Fairfield St|GTH
Fairmont St|GTH
Farragut Ave|GM
Fairview Road|GT
Fells Ave|GT
Fells Terrace|GT
Fellsview Ave|BT
Fellsway|M WELLINGTON TO BJ'S BLUE/BJ'S TO SALEM GREEN
Fellsway West|GT
Fern Road|GT
Fifth St|BM
First St|BM
Fleming St|GF
Florence Ave|GT
Florence St|GF
Forest St (even # List 's ONLY)|GW
Forest St (odd # List 's ONLY)|BT
Foss St|BT
Foster Ct|BM
Fountain Ct.|BT
Fountain St|BT
Fountain Terrace|BT
Fourth St|BM
Franklin Ave|GW
Franklin St|GM
Frederick Ave|GF
Frye Road|GT
Fulbright St|BF
Fulton Spring Rd (East of Fulton)|GT
Fulton Spring Rd (West of Fulton)|BT
Fulton St (North of Fellsway)|GT
Fulton St (South of Fellsway)|BT
# List G
Garden St|BT
Garfield Ave|GM
Gaston St (East of Fulton)|GT
Gaston St (West of Fulton)|BT
George St|BTH
Gibson St|BM
Gilson Ave|BT
Girard Rd|GT
Gleason St|BW
Glenwood Ave|BM
Golden Ave|BF
Golden Ct|BF
Goldsmith Ave|BF
Gordon Rd|BT
Gordon St|GTH
Gorham Rd|BW
Gourley Rd|BTH
Governors Ave|GW
Grace Rd|GTH
Grandview Ave|GW
Granite Rd|GT
Grant Ave|GM
Granville Terrace|GF
Green Rd|GW
Greenhalge St|BT
Greenleaf Ave|BTH
Greenwood St|BM
Grove St (North of tracks)|BW
Grove St (South of tracks)|GTH
Grover Rd|GT
Guild St|BT
# List H
Hadley Place|GM
Hadley St|BT
Haines St|BT
Hale Ave|BF
Hall Ave|GW
Hall St|BM
Hamilton St|GTH
Hamlin Ave|BM
Hammond Place|BW
Hancock Ave|BF
Hancock Ct.|BF
Hancock St|BF
Harold St|GTH
Harris Rd|GTH
Harrison St|GT
Harvard Ave|GTH
Harvard St (East of Main)|BF
Harvard St (West of Main)|GF
Hastings Lane|BW
Hatch Rd|BW
Hatch St|BT
Hawthorn St|GTH
Headland Way|GW
Held Circle|GT
Henley St|BM
Henry St|BF
Hickory Ave|GT
Hicks Ave|BF
Higgins Ave|BF
High St (Square to Winthop)|GW
High St (Winthrop to tracks)|BW
High St (tracks to Arlington)|GTH
Highland Ave|GT
Highland Terrace|GT
Hillcroft Park|BW
Hillsboro Rd|GT
Hillsdale Rd|GTH
Hillside Ave|GW
Hinsdale St|GF
Hobbs Rd|BW
Holmes Rd|GW
Holton St|GTH
Homer Circle|BT
Hooker St|GM
Horne Ave|GT
Howard Rd|GT
Howland Circle|BW
Hume Ave|BTH
Hunewell Ave|BM
Hurlcroft Ave|GM
Hutchins Rd|GW
# List IJK
Intervale Ave|GW
Irving St|BW
Jackson Rd|GTH
James St|BF
Jeremiah Circle|GW
Jerome St|GTH
Joan Rd|BW
Johnson Ave|GTH
Joseph St|BF
Josephine Rd|BW
Joyce Rd|GW
Judkins Rd|GW
Keith Rd|GW
Kenmere Rd|GM
Kenway St|BF
Kilgore Ave|GTH
Kilsyth Rd|BF
King Ave|GW
Knollwood Rd|BTH
# List L
Laird Rd|GTH
Lakeview|GTH
Lambert St|GM
Landry Rd|GT
Lapham St|BM
Larkin Rd|GT
Laurel St|BW
Lauriat Place|BM
Lawler Rd|GTH
Lawn Park|GF
Lawrence Rd|GW
Lawrence St|GM
Lee St|GW
Leighton St|GT
Leon Circle|BT
Leonard Circle|BT
Lewis St|BT
Leyden Ave|BF
Leyden St|BF
Liberty Ave|BF
Light Guard Drive|BM
Lila Ave|GT
Lily Pond Lane|GW
Lincoln Rd|GW
Lincoln St|GTH
Linden St|BM
Linwood St|GM
Locke Rd|BW
Locust St|BM
Logan Ave|GM
Long St|BT
Lookout Rd|GT
Lorraine Rd|BW
Lovering Rd|GTH
Lowell Ct|GM
Lund Rd|GT
Luther Rd|GW
Lyman Ave|BTH
# List M
Mabelle Ave|GT
Macklin Rd|GT
Madison St|BW
Magoun Ave|BM
Main St|BF
Malden St|GM
Malvern Terrace|BF
Mammola Way|GT
Mangles St|GT
Manning St|BTH
Maple Ave|BTH
Maple Park Ave|BT
Marine St|BM
Marion St|GF
Marshall St|BTH
Marston St|BTH
Martin St|BTH
Mary Kenney Way|GW
Mason St|BTH
Massachusetts Ave|GW
Maurice St|GT
Maverick St|BM
Mayberry Ave|BF
Maynard St|BT
McCall St|GT
McCormack Ave.|GT
McDonald Rd|BM
Medford St|GF
Metcalf St|BTH
Middlesex Ave|BM
Mitchell Ave|GT
Monmouth Ave|BW
Monument St|GTH
Monument Terrace|GTH
Morgan Ave|GT
Morrison St|GT
Morton Ave|GF
Murray Hill Rd|GT
Murray St|GT
Myrtle St (all but # List 159)|GM
Myrtle St (# List 159 only)|BM
Mystic Ave|BF
Mystic River Rd|GTH
Mystic St (North of High)|BW
Mystic St (South of High)|BW
Mystic St. Ext.|BW
Mystic Valley Parkway (Winthrop to tracks)|BW
Mystic Valley Parkway (tracks to Arlington line)|GTH
# List NOP
Nathaniel Rd|GT
Navarro Circle|GT
Newburn Ave|GF
Newcomb St|GM
Newport Ave|BT
Newton Rd|GTH
Ninth St|BM
North St (North of Boston Ave)|BTH
North St (South of Boston Ave)|GTH
North West Traincroft|GW
Norton Ave|BTH
Norwich Circle|BW
Oak Bluff|BT
Oak Road|GT
Oakland Park|BT
Oakland St|BT
Oak Ridge Rd|GTH
Orchard St|BTH
Osborne Road|BW
Osgood St|GTH
Otis St|GM
Packard Ave|GTH
Palmer St|GT
Paris St|BT
Park Ave|GT
Park St (North of Salem)|BT
Park St (South of Salem)|GM
Park St Court|GM
Parkway Rd|BT
Paul Rd|GW
Pearl St|GF
Pearson Rd|GF
Pembroke St|BM
Piedmont Rd|BW
Pierce Ave|BF
Piggott Rd|BTH
Pilgrim Rd|GW
Pine Ridge Rd|GTH
Pine Ridge Terrace|GTH
Pinkert St|GM
Pinkham Rd|GTH
Pitcher Ave|GTH
Playstead Rd|BW
Pleasant St|BM
Pleasant St Court|BM
Pond Circle|BT
Poole St|GM
Porter Rd|GW
Powderhouse Rd|GW
Powderhouse Rd Ext|GW
Powderhouse Terrace|GW
Prescott St|BW
Princeton St|GF
Priscilla Lane|GW
# List QR
Quincy St|GTH
Radcliffe St|GF
Ralph St|GT
Ramshead Rd|GW
Rand St|GT
Ravine Rd|GTH
Raymond St|GT
Reardon Rd|BF
Regis Rd|GT
Renfrew St|GF
Revere Place|GM
Rhinecliff St|GF
Rice Ave|BF
Richard St|GT
Ridgeway Rd|BT
Ripley Rd|GW
Rita Dr|GT
Riverside Ave|BM
Roberts Rd|BW
Robinson Rd|BW
Rock Glen Circle|GT
Rock Glen Rd|GT
Rock Hill St|BW
Rockwell Ave|BM
Rockwood Terr|BT
Roland St|BW
Ronaele Rd|GW
Roosevelt Rd|GW
Ross St|BM
Royall St|GF
Rural Ave|GW
Russell St|BT
# List S
Sagamore Ave|GTH
Salem St (I-93 to Cherry)|BT
Salem St (Cherry to Fellsway)|GM
Saltonstall Rd|GTH
Samson Rd|GW
Sanger St|BF
Sargent Rd|GW
Saunders St|BT
Savin St|GT
Sawyer St|GT
Schoolhouse Rd|BW
Schofield Sq|BF
Scott St|BT
Second St|BM
Seventh St|BM
Shapley Ave|BF
Sharon St|GTH
Shepherd Rd|GTH
Sheridan Ave|GM
Sherman Ct|BM
Sherman Pl|BM
Sheman St|GTH
Sherwood Rd|GW
Ship Ave|BM
Shirley Rd|BW
Short St|GT
Simonds Ct|BTH
Sixth St|BM
Smith Lane|BW
Smith St|BF
South Border Rd|GW
South St|BTH
South St Court|BTH
Spencer Road|BTH
Sprague Ct.|BM
Spring St (Washington to Salem)|GM
Spring St (Riverside to Washington)|BM
Spring St Ext.|GM
St. Clare Rd|BT
St. Clements Rd|GF
St. Denis Ave|GT
St. Francis St|BT
St. James Rd|BM
St. Mary St|GM
Stanley Ave|GF
Stearns Ave|GF
Sterling St|GF
Stevens St|GTH
Stickney Rd|GW
Stoughton St|GTH
Stowers Ave|GT
Strathmore Rd|BF
Sturges St (East of Fulton)|GT
Sturges St (West of Fulton)|BT
Sturtevant Terrace|BTH
Suffolk St|BW
Summer Ave|BF
Summer St|BTH
Summit Rd|GW
Sumner Ave|BF
Sunnyside Terr|BF
Sunset Ave|BTH
Sunset Rd|GTH
Surrey St|GM
Swan St|BF
Sycamore Ave|BM
Sydney St|BM
Sylvia Rd|BF
Symmes St|BW
# List TUV
Taft St|BT
Tainter St|BT
Talbot St|BT
Tamar Dr|GT
Taylor St|BTH
Teele Ct|BW
Temple St|GTH
Terrace Rd|GW
Terrier Road|BW
Tesla Ave|GTH
Teton Lane|GT
Thatcher St|BM
Third St|BM
Thomas St|BTH
Theresa Ave|GT
Tontine St|GTH
Touro Ave|BTH
Traincroft|GW
Trainer Ave|GT
Trout Ave|BF
Tucker St|GT
Turrell Ave|GW
Tyler Ave|GTH
Union St|BF
University Ave|GTH
Upland Rd|BT
Upton Terr|GW
Usher Road|BW
Valley Park St|BW
Valley Place|BT
Valley Rd|GT
Valley St|BT
Vassar St|GF
Vernon St|BW
Via Marino|GW
Victor St|GT
Vine St|GM
Vista Ave|GT
# List WY
Waddell St|GT
Wagner Rd|BT
Walker St|BT
Walking Ct|BTH
Walnut St|BTH
Walsh St|BT
Walter St|BT
Wareham St|GF
Warner St|GF
Warren St|BW
Washington Place|BM
Washington St|GM
Wason St (East of Fulton)|GT
Wason St (West of Fulton)|BT
Water St|BT
Watervale Rd|GT
Webber St|BT
Webster St|BT
Wegdemere Rd|BTH
Welgate Rd|GTH
Wellesley St|GF
Wellington St|BM
West St|BTH
West Dove St|BW
Westvale Rd|GW
Westwood Rd|GW
Wheeler Ave|BF
Wheelwright Rd|BW
Whitman Rd|BW
Whitney Rd|GW
Whittemore St|BF
Whittier Rd|GW
Whittle Terr|BW
White St|BF
Wicklow Ave|GM
Wildwood Rd|BW
Willard Ave|BF
William Place|GF
William St|GF
Willis Ave|BF
Wilson St|GT
Winchester Court|GF
Winchester Place|GF
Winchester St|GF
Windsor Rd|GF
Winford Way|GW
Winslow Ave|GT
Winter Hill Rd|GF
Winter St|BTH
Winthrop Ct|BTH
Winthrop Place|BTH
Winthrop St (City line to High)|GW
Winthrop St (High to Mystic Valley Pkwy)|BW
Winthrop St (Mystic Valley Pkwy to Boston Ave)|BTH
Winthrop St (Boston Ave to Sunset Rd)|GTH
Woburn St|BW
Wolcott Park|BW
Wolcott St|BW
Woodbine Rd|BTH
Woodland Ave|GW
Woodland Rd|GTH
Woodrow Ave|BT
Woodruff Ave|BM
Woods Edge Rd|BW
Woods Rd|BW
Woodside Rd|GW
Worster St|GT
Wright Ave|BF
Wyman St|BW
Yale St|GF
Yoemans Ave|GM
`;
