export interface SingaporeStop {
  id: string;
  name: string;
  code?: string;
  type: 'MRT' | 'LRT' | 'Bus Interchange / Stop';
  lines: string;
  lat: number;
  lng: number;
}

export const SINGAPORE_STOPS: SingaporeStop[] = [
  { id: 'admiralty', name: 'Admiralty', code: 'NS10', type: 'MRT', lines: 'North-South Line', lat: 1.4406, lng: 103.8009 },
  { id: 'aljunied', name: 'Aljunied', code: 'EW9', type: 'MRT', lines: 'East-West Line', lat: 1.3164, lng: 103.8829 },
  { id: 'ang-mo-kio', name: 'Ang Mo Kio', code: 'NS16', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.3700, lng: 103.8495 },
  { id: 'bartley', name: 'Bartley', code: 'CC12', type: 'MRT', lines: 'Circle Line', lat: 1.3425, lng: 103.8802 },
  { id: 'bayfront', name: 'Bayfront', code: 'CE1 / DT16', type: 'MRT', lines: 'Circle / Downtown Line', lat: 1.2819, lng: 103.8591 },
  { id: 'bayshore', name: 'Bayshore', code: 'TE29', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3131, lng: 103.9422 },
  { id: 'beauty-world', name: 'Beauty World', code: 'DT5', type: 'MRT', lines: 'Downtown Line', lat: 1.3412, lng: 103.7758 },
  { id: 'bedok', name: 'Bedok', code: 'EW5', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3240, lng: 103.9300 },
  { id: 'bedok-north', name: 'Bedok North', code: 'DT29', type: 'MRT', lines: 'Downtown Line', lat: 1.3347, lng: 103.9179 },
  { id: 'bedok-reservoir', name: 'Bedok Reservoir', code: 'DT30', type: 'MRT', lines: 'Downtown Line', lat: 1.3366, lng: 103.9322 },
  { id: 'bedok-south', name: 'Bedok South', code: 'TE30', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3159, lng: 103.9498 },
  { id: 'bencoolen', name: 'Bencoolen', code: 'DT21', type: 'MRT', lines: 'Downtown Line', lat: 1.2989, lng: 103.8504 },
  { id: 'bendemeer', name: 'Bendemeer', code: 'DT23', type: 'MRT', lines: 'Downtown Line', lat: 1.3137, lng: 103.8630 },
  { id: 'bishan', name: 'Bishan', code: 'NS17 / CC15', type: 'MRT', lines: 'North-South / Circle Line · Bus Int', lat: 1.3513, lng: 103.8491 },
  { id: 'boon-keng', name: 'Boon Keng', code: 'NE9', type: 'MRT', lines: 'North East Line', lat: 1.3193, lng: 103.8616 },
  { id: 'boon-lay', name: 'Boon Lay', code: 'EW27', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3386, lng: 103.7061 },
  { id: 'botanic-gardens', name: 'Botanic Gardens', code: 'CC19 / DT9', type: 'MRT', lines: 'Circle / Downtown Line', lat: 1.3221, lng: 103.8150 },
  { id: 'braddell', name: 'Braddell', code: 'NS18', type: 'MRT', lines: 'North-South Line', lat: 1.3405, lng: 103.8468 },
  { id: 'bras-basah', name: 'Bras Basah', code: 'CC2', type: 'MRT', lines: 'Circle Line', lat: 1.2969, lng: 103.8507 },
  { id: 'bright-hill', name: 'Bright Hill', code: 'TE7', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3633, lng: 103.8331 },
  { id: 'buangkok', name: 'Buangkok', code: 'NE15', type: 'MRT', lines: 'North East Line · Bus Interchange', lat: 1.3829, lng: 103.8931 },
  { id: 'bugis', name: 'Bugis', code: 'EW12 / DT14', type: 'MRT', lines: 'East-West / Downtown Line', lat: 1.3005, lng: 103.8557 },
  { id: 'bukit-batok', name: 'Bukit Batok', code: 'NS2', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.3490, lng: 103.7496 },
  { id: 'bukit-gombak', name: 'Bukit Gombak', code: 'NS3', type: 'MRT', lines: 'North-South Line', lat: 1.3586, lng: 103.7518 },
  { id: 'bukit-merah-int', name: 'Bukit Merah Bus Interchange', code: '10009', type: 'Bus Interchange / Stop', lines: 'Bus Services 14, 16, 131, 147, 198', lat: 1.2837, lng: 103.8169 },
  { id: 'bukit-panjang', name: 'Bukit Panjang', code: 'DT1 / BP6', type: 'MRT', lines: 'Downtown Line / Bukit Panjang LRT', lat: 1.3790, lng: 103.7615 },
  { id: 'buona-vista', name: 'Buona Vista', code: 'EW21 / CC22', type: 'MRT', lines: 'East-West / Circle Line', lat: 1.3072, lng: 103.7903 },
  { id: 'caldecott', name: 'Caldecott', code: 'CC17 / TE9', type: 'MRT', lines: 'Circle / Thomson-East Coast Line', lat: 1.3377, lng: 103.8395 },
  { id: 'canberra', name: 'Canberra', code: 'NS12', type: 'MRT', lines: 'North-South Line', lat: 1.4431, lng: 103.8297 },
  { id: 'cashew', name: 'Cashew', code: 'DT2', type: 'MRT', lines: 'Downtown Line', lat: 1.3698, lng: 103.7644 },
  { id: 'changi-airport', name: 'Changi Airport', code: 'CG2', type: 'MRT', lines: 'East-West Line (Changi Branch)', lat: 1.3574, lng: 103.9885 },
  { id: 'changi-village', name: 'Changi Village Bus Terminal', code: '99009', type: 'Bus Interchange / Stop', lines: 'Bus Services 2, 29, 59, 109', lat: 1.3891, lng: 103.9882 },
  { id: 'chinatown', name: 'Chinatown', code: 'NE4 / DT19', type: 'MRT', lines: 'North East / Downtown Line', lat: 1.2844, lng: 103.8434 },
  { id: 'chinese-garden', name: 'Chinese Garden', code: 'EW25', type: 'MRT', lines: 'East-West Line', lat: 1.3424, lng: 103.7326 },
  { id: 'choa-chu-kang', name: 'Choa Chu Kang', code: 'NS4 / BP1', type: 'MRT', lines: 'North-South Line / LRT · Bus Int', lat: 1.3854, lng: 103.7443 },
  { id: 'city-hall', name: 'City Hall', code: 'NS25 / EW13', type: 'MRT', lines: 'North-South / East-West Line', lat: 1.2932, lng: 103.8520 },
  { id: 'clarke-quay', name: 'Clarke Quay', code: 'NE5', type: 'MRT', lines: 'North East Line', lat: 1.2884, lng: 103.8466 },
  { id: 'clementi', name: 'Clementi', code: 'EW23', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3151, lng: 103.7652 },
  { id: 'commonwealth', name: 'Commonwealth', code: 'EW20', type: 'MRT', lines: 'East-West Line', lat: 1.3025, lng: 103.7983 },
  { id: 'compassvale', name: 'Compassvale', code: 'SE1', type: 'LRT', lines: 'Sengkang LRT (East Loop)', lat: 1.3945, lng: 103.9005 },
  { id: 'coral-edge', name: 'Coral Edge', code: 'PE3', type: 'LRT', lines: 'Punggol LRT (East Loop)', lat: 1.3939, lng: 103.9126 },
  { id: 'dakota', name: 'Dakota', code: 'CC8', type: 'MRT', lines: 'Circle Line', lat: 1.3085, lng: 103.8888 },
  { id: 'dhoby-ghaut', name: 'Dhoby Ghaut', code: 'NS24 / NE6 / CC1', type: 'MRT', lines: 'NSL / NEL / Circle Line', lat: 1.2993, lng: 103.8458 },
  { id: 'dover', name: 'Dover', code: 'EW22', type: 'MRT', lines: 'East-West Line', lat: 1.3114, lng: 103.7786 },
  { id: 'downtown', name: 'Downtown', code: 'DT17', type: 'MRT', lines: 'Downtown Line', lat: 1.2794, lng: 103.8528 },
  { id: 'esplanade', name: 'Esplanade', code: 'CC3', type: 'MRT', lines: 'Circle Line', lat: 1.2937, lng: 103.8551 },
  { id: 'eunos', name: 'Eunos', code: 'EW7', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3198, lng: 103.9032 },
  { id: 'expo', name: 'Expo', code: 'CG1 / DT35', type: 'MRT', lines: 'East-West (Changi) / Downtown Line', lat: 1.3354, lng: 103.9615 },
  { id: 'farrer-park', name: 'Farrer Park', code: 'NE8', type: 'MRT', lines: 'North East Line', lat: 1.3123, lng: 103.8542 },
  { id: 'farrer-road', name: 'Farrer Road', code: 'CC20', type: 'MRT', lines: 'Circle Line', lat: 1.3174, lng: 103.8074 },
  { id: 'ferndale', name: 'Fernvale', code: 'SW5', type: 'LRT', lines: 'Sengkang LRT (West Loop)', lat: 1.3919, lng: 103.8763 },
  { id: 'fort-canning', name: 'Fort Canning', code: 'DT20', type: 'MRT', lines: 'Downtown Line', lat: 1.2925, lng: 103.8443 },
  { id: 'gardens-by-the-bay', name: 'Gardens by the Bay', code: 'TE22', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2785, lng: 103.8675 },
  { id: 'geylang-bahru', name: 'Geylang Bahru', code: 'DT24', type: 'MRT', lines: 'Downtown Line', lat: 1.3213, lng: 103.8716 },
  { id: 'great-world', name: 'Great World', code: 'TE15', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2940, lng: 103.8337 },
  { id: 'gul-circle', name: 'Gul Circle', code: 'EW30', type: 'MRT', lines: 'East-West Line', lat: 1.3195, lng: 103.6605 },
  { id: 'harbourfront', name: 'HarbourFront', code: 'NE1 / CC29', type: 'MRT', lines: 'North East / Circle Line · Bus Int', lat: 1.2654, lng: 103.8214 },
  { id: 'havelock', name: 'Havelock', code: 'TE16', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2885, lng: 103.8336 },
  { id: 'haw-par-villa', name: 'Haw Par Villa', code: 'CC25', type: 'MRT', lines: 'Circle Line', lat: 1.2826, lng: 103.7817 },
  { id: 'hillview', name: 'Hillview', code: 'DT3', type: 'MRT', lines: 'Downtown Line', lat: 1.3623, lng: 103.7674 },
  { id: 'holland-village', name: 'Holland Village', code: 'CC21', type: 'MRT', lines: 'Circle Line', lat: 1.3122, lng: 103.7964 },
  { id: 'hougang', name: 'Hougang', code: 'NE14', type: 'MRT', lines: 'North East Line · Bus Interchange', lat: 1.3713, lng: 103.8924 },
  { id: 'jalan-besar', name: 'Jalan Besar', code: 'DT22', type: 'MRT', lines: 'Downtown Line', lat: 1.3052, lng: 103.8553 },
  { id: 'jelapang', name: 'Jelapang', code: 'BP12', type: 'LRT', lines: 'Bukit Panjang LRT', lat: 1.3867, lng: 103.7645 },
  { id: 'joo-koon', name: 'Joo Koon', code: 'EW29', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3277, lng: 103.6783 },
  { id: 'jurong-east', name: 'Jurong East', code: 'NS1 / EW24', type: 'MRT', lines: 'North-South / East-West · Bus Int', lat: 1.3332, lng: 103.7423 },
  { id: 'kaki-bukit', name: 'Kaki Bukit', code: 'DT28', type: 'MRT', lines: 'Downtown Line', lat: 1.3350, lng: 103.9085 },
  { id: 'kallang', name: 'Kallang', code: 'EW10', type: 'MRT', lines: 'East-West Line', lat: 1.3115, lng: 103.8714 },
  { id: 'katong-park', name: 'Katong Park', code: 'TE24', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2980, lng: 103.8862 },
  { id: 'kembangan', name: 'Kembangan', code: 'EW6', type: 'MRT', lines: 'East-West Line', lat: 1.3210, lng: 103.9129 },
  { id: 'kent-ridge', name: 'Kent Ridge', code: 'CC24', type: 'MRT', lines: 'Circle Line (NUH / NUS)', lat: 1.2935, lng: 103.7846 },
  { id: 'khatib', name: 'Khatib', code: 'NS14', type: 'MRT', lines: 'North-South Line', lat: 1.4174, lng: 103.8330 },
  { id: 'king-albert-park', name: 'King Albert Park', code: 'DT6', type: 'MRT', lines: 'Downtown Line', lat: 1.3357, lng: 103.7834 },
  { id: 'kovan', name: 'Kovan', code: 'NE13', type: 'MRT', lines: 'North East Line', lat: 1.3602, lng: 103.8851 },
  { id: 'kranji', name: 'Kranji', code: 'NS7', type: 'MRT', lines: 'North-South Line', lat: 1.4251, lng: 103.7621 },
  { id: 'labrador-park', name: 'Labrador Park', code: 'CC27', type: 'MRT', lines: 'Circle Line', lat: 1.2723, lng: 103.8026 },
  { id: 'lakeside', name: 'Lakeside', code: 'EW26', type: 'MRT', lines: 'East-West Line', lat: 1.3443, lng: 103.7209 },
  { id: 'lavender', name: 'Lavender', code: 'EW11', type: 'MRT', lines: 'East-West Line', lat: 1.3074, lng: 103.8628 },
  { id: 'lentor', name: 'Lentor', code: 'TE5', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3855, lng: 103.8357 },
  { id: 'little-india', name: 'Little India', code: 'NE7 / DT12', type: 'MRT', lines: 'North East / Downtown Line', lat: 1.3068, lng: 103.8492 },
  { id: 'lorong-chuan', name: 'Lorong Chuan', code: 'CC14', type: 'MRT', lines: 'Circle Line', lat: 1.3516, lng: 103.8641 },
  { id: 'macpherson', name: 'MacPherson', code: 'CC10 / DT26', type: 'MRT', lines: 'Circle / Downtown Line', lat: 1.3266, lng: 103.8904 },
  { id: 'marine-parade', name: 'Marine Parade', code: 'TE26', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3026, lng: 103.9049 },
  { id: 'marine-terrace', name: 'Marine Terrace', code: 'TE27', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3067, lng: 103.9151 },
  { id: 'marina-bay', name: 'Marina Bay', code: 'NS27 / CE2 / TE20', type: 'MRT', lines: 'NSL / Circle / TEL', lat: 1.2764, lng: 103.8546 },
  { id: 'marina-south-pier', name: 'Marina South Pier', code: 'NS28', type: 'MRT', lines: 'North-South Line', lat: 1.2710, lng: 103.8632 },
  { id: 'marsiling', name: 'Marsiling', code: 'NS8', type: 'MRT', lines: 'North-South Line', lat: 1.4325, lng: 103.7741 },
  { id: 'marymount', name: 'Marymount', code: 'CC16', type: 'MRT', lines: 'Circle Line', lat: 1.3487, lng: 103.8394 },
  { id: 'mattar', name: 'Mattar', code: 'DT25', type: 'MRT', lines: 'Downtown Line', lat: 1.3269, lng: 103.8832 },
  { id: 'maxwell', name: 'Maxwell', code: 'TE18', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2805, lng: 103.8439 },
  { id: 'mayflower', name: 'Mayflower', code: 'TE6', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3715, lng: 103.8366 },
  { id: 'meridian', name: 'Meridian', code: 'PE2', type: 'LRT', lines: 'Punggol LRT (East Loop)', lat: 1.3969, lng: 103.9089 },
  { id: 'mountbatten', name: 'Mountbatten', code: 'CC7', type: 'MRT', lines: 'Circle Line', lat: 1.3062, lng: 103.8825 },
  { id: 'napier', name: 'Napier', code: 'TE12', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3068, lng: 103.8190 },
  { id: 'newton', name: 'Newton', code: 'NS21 / DT11', type: 'MRT', lines: 'North-South / Downtown Line', lat: 1.3123, lng: 103.8380 },
  { id: 'nicoll-highway', name: 'Nicoll Highway', code: 'CC5', type: 'MRT', lines: 'Circle Line', lat: 1.2998, lng: 103.8636 },
  { id: 'novena', name: 'Novena', code: 'NS20', type: 'MRT', lines: 'North-South Line', lat: 1.3204, lng: 103.8438 },
  { id: 'ntu-campus', name: 'NTU / Pioneer North Bus Stop', code: '27211', type: 'Bus Interchange / Stop', lines: 'Bus Services 179, 199', lat: 1.3461, lng: 103.6812 },
  { id: 'nus-kent-ridge', name: 'NUS University Town Bus Stop', code: '16199', type: 'Bus Interchange / Stop', lines: 'Bus Services 33, 96, 151, 183, 196', lat: 1.3039, lng: 103.7743 },
  { id: 'oasis', name: 'Oasis', code: 'PE6', type: 'LRT', lines: 'Punggol LRT (East Loop)', lat: 1.4023, lng: 103.9127 },
  { id: 'one-north', name: 'one-north', code: 'CC23', type: 'MRT', lines: 'Circle Line', lat: 1.2998, lng: 103.7875 },
  { id: 'orchard', name: 'Orchard', code: 'NS22 / TE14', type: 'MRT', lines: 'North-South / TEL · Bus Stops', lat: 1.3040, lng: 103.8318 },
  { id: 'orchard-boulevard', name: 'Orchard Boulevard', code: 'TE13', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3024, lng: 103.8238 },
  { id: 'outram-park', name: 'Outram Park', code: 'EW16 / NE3 / TE17', type: 'MRT', lines: 'EWL / NEL / TEL', lat: 1.2802, lng: 103.8395 },
  { id: 'pasir-panjang', name: 'Pasir Panjang', code: 'CC26', type: 'MRT', lines: 'Circle Line', lat: 1.2762, lng: 103.7914 },
  { id: 'pasir-ris', name: 'Pasir Ris', code: 'EW1', type: 'MRT', lines: 'East-West Line · Bus Interchange', lat: 1.3730, lng: 103.9493 },
  { id: 'paya-lebar', name: 'Paya Lebar', code: 'EW8 / CC9', type: 'MRT', lines: 'East-West / Circle Line', lat: 1.3178, lng: 103.8923 },
  { id: 'pioneer', name: 'Pioneer', code: 'EW28', type: 'MRT', lines: 'East-West Line', lat: 1.3376, lng: 103.6973 },
  { id: 'potong-pasir', name: 'Potong Pasir', code: 'NE10', type: 'MRT', lines: 'North East Line', lat: 1.3314, lng: 103.8691 },
  { id: 'promenade', name: 'Promenade', code: 'CC4 / DT15', type: 'MRT', lines: 'Circle / Downtown Line', lat: 1.2931, lng: 103.8609 },
  { id: 'punggol', name: 'Punggol', code: 'NE17 / PTC', type: 'MRT', lines: 'North East Line / LRT · Bus Int', lat: 1.4052, lng: 103.9023 },
  { id: 'punggol-coast', name: 'Punggol Coast', code: 'NE18', type: 'MRT', lines: 'North East Line', lat: 1.4152, lng: 103.9102 },
  { id: 'queenstown', name: 'Queenstown', code: 'EW19', type: 'MRT', lines: 'East-West Line', lat: 1.2946, lng: 103.8061 },
  { id: 'raffles-place', name: 'Raffles Place', code: 'NS26 / EW14', type: 'MRT', lines: 'North-South / East-West Line', lat: 1.2839, lng: 103.8515 },
  { id: 'redhill', name: 'Redhill', code: 'EW18', type: 'MRT', lines: 'East-West Line', lat: 1.2896, lng: 103.8168 },
  { id: 'rochor', name: 'Rochor', code: 'DT13', type: 'MRT', lines: 'Downtown Line', lat: 1.3039, lng: 103.8528 },
  { id: 'sembawang', name: 'Sembawang', code: 'NS11', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.4491, lng: 103.8201 },
  { id: 'sengkang', name: 'Sengkang', code: 'NE16 / STC', type: 'MRT', lines: 'North East Line / LRT · Bus Int', lat: 1.3917, lng: 103.8955 },
  { id: 'serangoon', name: 'Serangoon', code: 'NE12 / CC13', type: 'MRT', lines: 'NEL / Circle Line · Bus Int', lat: 1.3497, lng: 103.8736 },
  { id: 'shenton-way', name: 'Shenton Way', code: 'TE19', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2777, lng: 103.8504 },
  { id: 'siglap', name: 'Siglap', code: 'TE28', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3100, lng: 103.9300 },
  { id: 'simei', name: 'Simei', code: 'EW3', type: 'MRT', lines: 'East-West Line', lat: 1.3432, lng: 103.9534 },
  { id: 'sixth-avenue', name: 'Sixth Avenue', code: 'DT7', type: 'MRT', lines: 'Downtown Line', lat: 1.3308, lng: 103.7975 },
  { id: 'somerset', name: 'Somerset', code: 'NS23', type: 'MRT', lines: 'North-South Line', lat: 1.3005, lng: 103.8390 },
  { id: 'springleaf', name: 'Springleaf', code: 'TE4', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3976, lng: 103.8179 },
  { id: 'stadium', name: 'Stadium', code: 'CC6', type: 'MRT', lines: 'Circle Line', lat: 1.3028, lng: 103.8753 },
  { id: 'stevens', name: 'Stevens', code: 'DT10 / TE11', type: 'MRT', lines: 'Downtown / Thomson-East Coast Line', lat: 1.3201, lng: 103.8260 },
  { id: 'tai-seng', name: 'Tai Seng', code: 'CC11', type: 'MRT', lines: 'Circle Line', lat: 1.3354, lng: 103.8884 },
  { id: 'tampines', name: 'Tampines', code: 'EW2 / DT32', type: 'MRT', lines: 'East-West / Downtown · Bus Int', lat: 1.3533, lng: 103.9452 },
  { id: 'tampines-east', name: 'Tampines East', code: 'DT33', type: 'MRT', lines: 'Downtown Line', lat: 1.3562, lng: 103.9546 },
  { id: 'tampines-west', name: 'Tampines West', code: 'DT31', type: 'MRT', lines: 'Downtown Line', lat: 1.3455, lng: 103.9384 },
  { id: 'tan-kah-kee', name: 'Tan Kah Kee', code: 'DT8', type: 'MRT', lines: 'Downtown Line', lat: 1.3257, lng: 103.8077 },
  { id: 'tanah-merah', name: 'Tanah Merah', code: 'EW4 / CG', type: 'MRT', lines: 'East-West Line (Changi Transfer)', lat: 1.3272, lng: 103.9463 },
  { id: 'tanjong-katong', name: 'Tanjong Katong', code: 'TE25', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2994, lng: 103.8975 },
  { id: 'tanjong-pagar', name: 'Tanjong Pagar', code: 'EW15', type: 'MRT', lines: 'East-West Line', lat: 1.2765, lng: 103.8458 },
  { id: 'tanjong-rhu', name: 'Tanjong Rhu', code: 'TE23', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.2974, lng: 103.8734 },
  { id: 'telok-ayer', name: 'Telok Ayer', code: 'DT18', type: 'MRT', lines: 'Downtown Line', lat: 1.2821, lng: 103.8486 },
  { id: 'telok-blangah', name: 'Telok Blangah', code: 'CC28', type: 'MRT', lines: 'Circle Line', lat: 1.2707, lng: 103.8098 },
  { id: 'tiong-bahru', name: 'Tiong Bahru', code: 'EW17', type: 'MRT', lines: 'East-West Line', lat: 1.2861, lng: 103.8270 },
  { id: 'toa-payoh', name: 'Toa Payoh', code: 'NS19', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.3326, lng: 103.8475 },
  { id: 'tuas-link', name: 'Tuas Link', code: 'EW33', type: 'MRT', lines: 'East-West Line', lat: 1.3409, lng: 103.6369 },
  { id: 'upper-changi', name: 'Upper Changi', code: 'DT34', type: 'MRT', lines: 'Downtown Line (SUTD)', lat: 1.3417, lng: 103.9615 },
  { id: 'upper-thomson', name: 'Upper Thomson', code: 'TE8', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.3544, lng: 103.8329 },
  { id: 'woodlands', name: 'Woodlands', code: 'NS9 / TE2', type: 'MRT', lines: 'NSL / TEL · Bus Interchange', lat: 1.4369, lng: 103.7865 },
  { id: 'woodlands-north', name: 'Woodlands North', code: 'TE1', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.4483, lng: 103.7857 },
  { id: 'woodlands-south', name: 'Woodlands South', code: 'TE3', type: 'MRT', lines: 'Thomson-East Coast Line', lat: 1.4274, lng: 103.7932 },
  { id: 'woodleigh', name: 'Woodleigh', code: 'NE11', type: 'MRT', lines: 'North East Line · Bus Interchange', lat: 1.3392, lng: 103.8708 },
  { id: 'yew-tee', name: 'Yew Tee', code: 'NS5', type: 'MRT', lines: 'North-South Line', lat: 1.3975, lng: 103.7475 },
  { id: 'yio-chu-kang', name: 'Yio Chu Kang', code: 'NS15', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.3817, lng: 103.8449 },
  { id: 'yishun', name: 'Yishun', code: 'NS13', type: 'MRT', lines: 'North-South Line · Bus Interchange', lat: 1.4295, lng: 103.8350 },
];

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateTransitDistanceKm(
  origin: SingaporeStop,
  destination: SingaporeStop
): number {
  if (origin.id === destination.id) return 1.2;
  const straightKm = haversineDistanceKm(
    origin.lat,
    origin.lng,
    destination.lat,
    destination.lng
  );
  // Singapore MRT/bus routing factor (~1.18x straight line), clamped to LTA fare scale
  return Math.max(0.8, Math.min(45.0, Number((straightKm * 1.18).toFixed(1))));
}

export function findMatchingStops(query: string, limit = 8): SingaporeStop[] {
  const q = query.trim().toLowerCase();
  if (!q) return SINGAPORE_STOPS.slice(0, limit);

  const scored: { stop: SingaporeStop; score: number }[] = [];
  for (const stop of SINGAPORE_STOPS) {
    const nameLower = stop.name.toLowerCase();
    const codeLower = (stop.code ?? '').toLowerCase();
    const linesLower = stop.lines.toLowerCase();

    if (nameLower === q || codeLower === q) {
      scored.push({ stop, score: 100 });
    } else if (nameLower.startsWith(q) || codeLower.startsWith(q)) {
      scored.push({ stop, score: 80 });
    } else if (nameLower.includes(q) || codeLower.includes(q)) {
      scored.push({ stop, score: 60 });
    } else if (linesLower.includes(q)) {
      scored.push({ stop, score: 30 });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.stop.name.localeCompare(b.stop.name);
  });

  return scored.slice(0, limit).map((s) => s.stop);
}

export function findBestStopMatch(fragment: string): SingaporeStop | undefined {
  const cleaned = fragment
    .toLowerCase()
    .replace(/\b(mrt|lrt|station|bus|stop|interchange|int|fare|from|to|calc|calculator|calculate)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length < 2) return undefined;
  const matches = findMatchingStops(cleaned, 1);
  if (matches.length === 0) return undefined;
  const top = matches[0];
  const topLower = top.name.toLowerCase();
  const codeLower = (top.code ?? '').toLowerCase();
  if (
    topLower.includes(cleaned) ||
    cleaned.includes(topLower) ||
    (codeLower && codeLower.includes(cleaned))
  ) {
    return top;
  }
  return undefined;
}
