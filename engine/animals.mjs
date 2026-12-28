// Every animal the kit can draw: [name on the cover, other words people use, emoji, checked fun fact].
// The facts are checked by hand. Small models often invent facts, so make.mjs uses these unless a person writes another one.
export const ANIMALS = {
  cat: ['cat', 'kitty kitten', '🐱', 'A cat\'s nose print is one of a kind, just like your fingerprint! 🐾'],
  tiger: ['tiger', '', '🐯', 'A tiger has stripes on its skin too, not only on its fur! 🐾'],
  lion: ['lion', 'lioness cub', '🦁', 'A lion\'s roar can be heard up to 8 kilometers away! 📣'],
  dog: ['dog', 'puppy doggy pup', '🐶', 'Many dogs can learn the meaning of more than 80 words! 🎾'],
  fox: ['fox', '', '🦊', 'Foxes wrap their fluffy tails around themselves to stay warm while they sleep! 💤'],
  bear: ['bear', 'teddy teddybear grizzly brownbear', '🐻', 'Newborn bear cubs are tiny. They weigh less than a loaf of bread! 🍞'],
  panda: ['panda', 'giantpanda', '🐼', 'Giant pandas can spend up to 14 hours a day eating bamboo! 🎋'],
  koala: ['koala', 'koalabear', '🐨', 'Koalas can sleep for up to 20 hours a day! 💤'],
  bunny: ['bunny', 'rabbit hare', '🐰', 'When rabbits are very happy, they jump and twist in the air. It is called a binky! 🥕'],
  mouse: ['mouse', 'mice', '🐭', 'Mice sing to each other, but most of their songs are too high for people to hear! 🎵'],
  elephant: ['elephant', '', '🐘', 'Elephants use their trunks to smell, drink, pick things up and even hug! 💙'],
  cow: ['cow', 'calf', '🐮', 'Cows have best friends, and they feel calmer when they are together! 🌼'],
  pig: ['pig', 'piglet piggy', '🐷', 'Pigs are very clever. They can learn their own names! 🌟'],
  sheep: ['sheep', 'lamb', '🐑', 'Sheep can remember the faces of about 50 other sheep! 💭'],
  raccoon: ['raccoon', 'racoon', '🦝', 'Raccoons have very sensitive front paws that help them find food in the dark! 🌙'],
  redpanda: ['red panda', '', '💡', 'Red pandas wrap their long fluffy tails around themselves like a blanket when it is cold! 🍃'],
  monkey: ['monkey', 'chimp ape', '🐵', 'Many monkeys clean each other\'s fur to show that they are friends! 🍌'],
  giraffe: ['giraffe', '', '🦒', 'A giraffe\'s neck has only 7 bones, the same number as yours! 🌿'],
  hippo: ['hippo', 'hippopotamus', '🦛', 'Hippos do not really swim. They walk and bounce along the bottom of the river! 💦'],
  capybara: ['capybara', '', '💡', 'Capybaras are the biggest rodents in the world, and they love to swim! 💦'],
  hamster: ['hamster', '', '🐹', 'Hamsters carry food home in their stretchy cheeks! 🌻'],
  otter: ['otter', 'seaotter', '🦦', 'Sea otters sometimes hold paws while they sleep, so they do not float away from each other! 🌊'],
  wolf: ['wolf', 'wolves', '🐺', 'Wolves howl to find their family. Other wolves can hear them from many kilometers away! 🌕'],
  polarbear: ['polar bear', 'icebear', '🐻‍❄️', 'Polar bear fur looks white, but the skin under it is black! ❄️'],
  leopard: ['leopard', '', '🐆', 'Every leopard has its own pattern of spots, just like your fingerprints! 🐾'],
  beaver: ['beaver', '', '🦫', 'A beaver\'s front teeth never stop growing. Chewing wood keeps them short! 🌳'],
  reindeer: ['reindeer', 'caribou', '🦌', 'Reindeer eyes change color: golden in summer and blue in winter! ❄️'],
  llama: ['llama', '', '🦙', 'Llamas hum to talk to each other. A mother even hums to her newborn baby! 🎵'],
  skunk: ['skunk', '', '🦨', 'Before it sprays, a skunk stamps its feet to say: please go away! 🐾'],
  meerkat: ['meerkat', '', '💡', 'Meerkats take turns standing guard while their family looks for food! 👀'],
  guineapig: ['guinea pig', 'cavy', '💡', 'When guinea pigs are very happy, they jump in the air and twist. It is called popcorning! 🍿'],
  badger: ['badger', '', '🦡', 'Badgers are very tidy. They carry fresh leaves and grass home to make a clean bed! 🍂'],
  porcupine: ['porcupine', '', '💡', 'A baby porcupine is called a porcupette, and its quills are soft when it is born! 💕'],
  unicorn: ['unicorn', '', '🦄', 'The unicorn is the national animal of Scotland! 🌈'],
  trex: ['T-Rex', 'tyrannosaurus tyrannosaurusrex tyrannosaur', '🦖', 'A T-Rex had about 60 teeth, and some of them were as long as a banana! 🍌'],
  stegosaurus: ['stegosaurus', 'stego', '🦕', 'A stegosaurus was as long as a bus, but its brain was only about the size of a lime! 🌿'],
  brachiosaurus: ['brachiosaurus', 'brachio', '🦕', 'A brachiosaurus was taller than a three-floor house, and it ate only plants! 🌿'],
};
const flat = s => String(s ?? '').toLowerCase().replace(/[^a-z]/g, '');
const one = s => s.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1');
/** "Red Pandas", "kitten", "a baby T-Rex" -> kit name, or null when the kit cannot draw it. */
export function findAnimal(text) {
  const names = Object.entries(ANIMALS).flatMap(([k, [n, more]]) => [k, flat(n), ...more.split(' ').filter(Boolean)].map(w => [w, k]));
  const hit = w => names.find(([n]) => n === w || n === one(w))?.[1], words = String(text ?? '').toLowerCase().split(/[^a-z]+/).filter(Boolean);
  if (hit(flat(text))) return hit(flat(text));
  for (let i = 0; i < words.length - 1; i++) if (hit(words[i] + words[i + 1])) return hit(words[i] + words[i + 1]);
  for (const w of words) if (hit(w)) return hit(w);
  return null;
}
