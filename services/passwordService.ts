// -----------------------------------------------------------------------------
// 1. Base curated list
// -----------------------------------------------------------------------------
const baseCommon = [
    '123456','000000', 'password', '123456789', '12345678', '12345', '111111', '1234567', 'qwerty', '123123', '987654321',
    'test', 'admin', 'user', 'pass', 'root', 'love', 'hello', 'world', 'secret', 'guest',
    'dragon', 'monkey', 'shadow', 'sunshine', 'princess', 'football', 'baseball', 'hacker', 'matrix', 'google',
    'apple', 'samsung', 'windows', 'linux', 'crypto', 'bitcoin', 'ethereum', 'dogecoin', 'security', 'anonymous',
    'master', 'superman', 'batman', 'spiderman', 'joker', 'winter', 'summer', 'spring', 'autumn', 'computer',
    'science', 'network', 'server', 'client', 'internet', 'protocol', 'firewall', 'malware', 'virus', 'trojan',
    'alpha', 'beta', 'gamma', 'delta', 'omega', 'epsilon', 'pakistan', 'eta', 'theta', 'iota',
    'kappa', 'lambda', 'home', 'nu', 'home', 'omicron', 'pi', 'rho', 'sigma', 'tau',
    'newyork', 'london', 'paris', 'tokyo', 'dubai', 'moscow', 'beijing', 'sydney', 'berlin', 'rome',
    'blue', 'green', 'red', 'black', 'white', 'silver', 'gold', 'pink', 'purple', 'orange',
    'money', 'cash', 'credit', 'bank', 'loan', 'pay', 'invoice', 'sale', 'discount', 'offer',
    'studio', 'movie', 'film', 'music', 'song', 'band', 'guitar', 'piano', 'drums', 'radio',
    'pizza', 'burger', 'coffee', 'tea', 'soda', 'water', 'beer', 'wine', 'whiskey', 'vodka',
    'hockey', 'soccer', 'tennis', 'cricket', 'golf', 'boxing', 'racing', 'olympics', 'leo', 'nfl',
    'michael', 'jennifer', 'jessica', 'ashley', 'matthew', 'daniel', 'christopher', 'joshua', 'andrew', 'james',
    'robert', 'john', 'mary', 'patricia', 'linda', 'barbara', 'elizabeth', 'maria', 'susan', 'margaret',
    '1980', '1981', '1982', '1983', '1984', '1985', '1986', '1987', '1988', '1989',
    '1990', '1991', '1992', '1993', '1994', '1995', '1996', '1997', '1998', '1999',
    '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008', '2009',
    '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019',
    '2020', '2021', '2022', '2023', '2024', '123qwe', 'qwe123', 'asdf', 'asdf123', 'zxcvbn',
    'letmein', 'welcome', 'iloveyou', 'adobe123', 'photoshop', 'login', 'member', 'freedom', 'whatever', 'qazwsx',
    '1q2w3e', '1qaz2wsx', 'zaq12wsx', 'baseball1', 'football1', 'soccer1', 'hannah', 'charlie', 'donald', 'michelle',

    // extended base items
    'password1', 'password123', 'qwerty123', 'abc123', 'abcd1234', 'test123', 'testtest', 'mypassword', 'mylogin', 'changeme',
    'default', 'administrator', 'superuser', 'letmein123', 'root123', 'system', '123456abc', '654321', 'qwert', 'asdfgh', 'pass123',
    'hello123', 'welcome1', 'welcome123', 'trustno1', 'unknown', 'simple', 'secure', 'notsecure', 'badpassword', 'tryagain',
    'love123', 'loveyou', 'iloveyou2', 'forever', 'baby', 'angel', 'sunshine1', 'rainbow', 'happy', 'smile',
    'friend', 'friends', 'family', 'brother', 'sister', 'mother', 'father', 'uncle', 'aunt', 'cousin',
    'car', 'bike', 'bus', 'train', 'plane', 'travel', 'trip', 'holiday', 'vacation', 'journey',
    'school', 'college', 'university', 'teacher', 'student', 'class', 'study', 'learning', 'education', 'degree',
    'engineer', 'doctor', 'nurse', 'lawyer', 'architect', 'artist', 'actor', 'singer', 'dancer', 'writer',
    'facebook', 'instagram', 'twitter', 'tiktok', 'snapchat', 'youtube', 'gmail', 'email', 'outlook', 'hotmail',
    'pakistan1', 'india', 'china', 'russia', 'usa', 'uk', 'canada', 'brazil', 'mexico', 'turkey',
    'lahore', 'karachi', 'islamabad', 'multan', 'faisalabad', 'peshawar', 'quetta', 'rawalpindi', 'gujranwala', 'sialkot',
    'password2020', 'password2021', 'password2022', 'password2023', 'password2024', 'qwerty2020', 'admin123', 'admin1', 'admin2020', 'admin2021',
    'root2020', 'root2021', 'root2022', 'root2023', 'root2024', 'welcome2020', 'welcome2021', 'welcome2022', 'welcome2023', 'welcome2024',
    'test2020', 'test2021', 'test2022', 'test2023', 'test2024', 'abc', 'abcd', 'abcde', 'abcdef', 'abcdefg',
    'aaaaaa', 'bbbbbb', 'cccccc', 'dddddd', 'eeeeee', 'ffffff', 'gggggg', 'hhhhhh', 'iiiiii', 'jjjjjj',
    'kitchen', 'home123', 'office', 'office123', 'company', 'business', 'manager', 'employee', 'job', 'career',
    'city', 'village', 'country', 'earth', 'world123', 'planet', 'galaxy', 'universe', 'moon', 'star',
    'cat', 'dog', 'fish', 'bird', 'tiger', 'lion', 'elephant', 'monkey1', 'bear', 'wolf',
    'rose', 'flower', 'tree', 'nature', 'forest', 'mountain', 'river', 'ocean', 'sea', 'lake',
    'storm', 'rain', 'snow', 'wind', 'cloud', 'weather', 'sky', 'sun', 'moonlight', 'thunder',
    'love1', 'love2', 'love3', 'sweet', 'sweetheart', 'cutie', 'beautiful', 'pretty', 'handsome', 'happy1',
    'super123', 'superhero', 'superpower', 'ironman', 'thor', 'hulk', 'wonderwoman', 'captain', 'marvel', 'flash',
    'pikachu', 'pokemon', 'naruto', 'sasuke', 'goku', 'vegeta', 'luffy', 'zoro', 'ichigo', 'eren',
    'batman123', 'superman123', 'spiderman123', 'joker123', 'matrix123', 'hacker123', 'anonymous1', 'dark', 'night', 'shadow1',
    'cricket123', 'football123', 'soccer123', 'basketball', 'volleyball', 'baseball123', 'golf123', 'tennis123', 'hockey123', 'racing123',
    'mercedes', 'bmw', 'audi', 'toyota', 'honda', 'suzuki', 'ford', 'nissan', 'hyundai', 'kia',
    'coffee123', 'tea123', 'pizza123', 'burger123', 'chocolate', 'cake', 'icecream', 'cookies', 'candy', 'sugar',
    'water123', 'juice', 'milk', 'lemon', 'orange1', 'banana', 'apple123', 'mango', 'grape', 'pear',
    'happynewyear', 'newyear2020', 'newyear2021', 'newyear2022', 'newyear2023', 'birthday', 'birthday123', 'bday', 'anniversary', 'specialday',
    'vacation123', 'holiday123', 'travel123', 'trip123', 'adventure', 'explore', 'discover', 'journey123', 'wander', 'wanderlust',
    'game', 'gamer', 'gaming', 'play', 'player', 'xbox', 'playstation', 'nintendo', 'steam', 'epic',
    'money123', 'rich', 'million', 'billion', 'wealth', 'fortune', 'cash123', 'credit123', 'bank123', 'loan123',
    'secure123', 'password!', 'password@', 'password#', 'password$', '123456!', 'qwerty!', 'iloveyou!', 'welcome!', 'admin!',
    'admin@123', 'root@123', 'login123', 'signup', 'member123', 'guest123', 'default123', 'hello!', 'hi123', 'bye123',
    'unknown123', 'secret123', 'hidden', 'confidential', 'private', 'public', 'access', 'permit', 'allow', 'deny'
];

// -----------------------------------------------------------------------------
// 2. Transformation function (supports letters, numbers, special chars)
// -----------------------------------------------------------------------------
const transformPassword = (p: string): string[] => {
  const out = new Set<string>();

  // Original
  out.add(p);

  // Variants
  out.add(p.toLowerCase());              
  out.add(p.toUpperCase());              
  if (p.length > 0) {
    out.add(p[0].toUpperCase() + p.slice(1)); // Capitalized first letter
    out.add(p[0].toLowerCase() + p.slice(1)); // Lowercase first letter
  }

  // Substitutions only on letters (leave existing special characters intact)
  const sub = p
    .replace(/a/gi, '@')
    .replace(/s/gi, '$')
    .replace(/o/gi, '0')
    .replace(/i/gi, '1')
    .replace(/e/gi, '3')
    .replace(/l/gi, '1');

  out.add(sub);
  out.add(sub.toUpperCase());
  if (sub.length > 0) {
    out.add(sub[0].toUpperCase() + sub.slice(1));
  }

  // Common weak suffixes
  const suffixes = ['!', '@123', '123', '2024', '#', '$', '%', '&'];
  for (const suf of suffixes) {
    out.add(`${p}${suf}`);
  }

  return [...out];
};

// -----------------------------------------------------------------------------
// 3. Generate ~1000 password list with transformations
// -----------------------------------------------------------------------------
// -----------------------------------------------------------------------------
// 3. Generate EXACTLY 1000 passwords with transformations
// -----------------------------------------------------------------------------

// 1. Gather variants from transformation
const transformed = baseCommon.flatMap(transformPassword);

// 2. Combine base + transformed (remove duplicates)
let combined = Array.from(new Set([...baseCommon, ...transformed]));

// 3. If still less than 1000, auto-fill with simple patterns
while (combined.length < 1000) {
  combined.push("fill" + combined.length.toString().padStart(4, "0"));
}

// 4. Final EXACT dictionary of 1000 entries
export const dictionary = combined.slice(0, 1000);




// -----------------------------------------------------------------------------
// 4. Hash function (MurmurHash3 x86 32-bit)
// -----------------------------------------------------------------------------
export const simpleHash = (str: string): string => {
  let remainder = str.length & 3;
  let bytes = str.length - remainder;
  let h1 = 0;
  const c1 = 0xcc9e2d51;
  const c2 = 0x1b873593;
  let i = 0;

  while (i < bytes) {
    let k1 =
      (str.charCodeAt(i) & 0xff) |
      ((str.charCodeAt(i + 1) & 0xff) << 8) |
      ((str.charCodeAt(i + 2) & 0xff) << 16) |
      ((str.charCodeAt(i + 3) & 0xff) << 24);

    i += 4;

    k1 = Math.imul(k1, c1);
    k1 = (k1 << 15) | (k1 >>> 17);
    k1 = Math.imul(k1, c2);

    h1 ^= k1;
    h1 = (h1 << 13) | (h1 >>> 19);
    h1 = (Math.imul(h1, 5) + 0xe654) | 0;
  }

  let k1 = 0;

  switch (remainder) {
    case 3:
      k1 ^= (str.charCodeAt(i + 2) & 0xff) << 16;
    case 2:
      k1 ^= (str.charCodeAt(i + 1) & 0xff) << 8;
    case 1:
      k1 ^= (str.charCodeAt(i) & 0xff);
      k1 = Math.imul(k1, c1);
      k1 = (k1 << 15) | (k1 >>> 17);
      k1 = Math.imul(k1, c2);
      h1 ^= k1;
  }

  h1 ^= str.length;
  h1 ^= h1 >>> 16;
  h1 = Math.imul(h1, 0x85ebca6b);
  h1 ^= h1 >>> 13;
  h1 = Math.imul(h1, 0xc2b2ae35);
  h1 ^= h1 >>> 16;

  return (h1 >>> 0).toString(16).padStart(8, '0');
};

// -----------------------------------------------------------------------------
// 5. Rainbow Table
// -----------------------------------------------------------------------------
export const generateRainbowTable = (): Map<string, string> => {
  const table = new Map<string, string>();
  for (const password of dictionary) {
    const hash = simpleHash(password);
    if (!table.has(hash)) {
      table.set(hash, password);
    }
  }
  return table;
};

export const rainbowTable = generateRainbowTable();

// -----------------------------------------------------------------------------
// Utility
// -----------------------------------------------------------------------------
export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
