const lettersContainer = document.getElementById("letters");

const dictionary = {

A:[
{
word:"Aesthetic",
meaning:"The way she carries herself makes even ordinary moments look beautiful."
},
{
word:"Authentic",
meaning:"Never trying to be someone else, and that's what makes her special."
},
{
word:"Aura",
meaning:"A quiet presence that people remember long after the conversation ends."
},
{
word:"Adorable",
meaning:"The little expressions and habits that make people smile."
},
{
word:"Affable",
meaning:"The kind of person who makes conversations feel effortless."
}
],

B:[
{
word:"Beautiful",
meaning:"More than appearance, it's the confidence and kindness she carries."
},
{
word:"Bright",
meaning:"Bringing positive energy wherever she goes."
},
{
word:"Brilliant",
meaning:"Thoughtful in ways that often go unnoticed."
},
{
word:"Bold",
meaning:"Having the courage to be herself."
},
{
word:"Beloved",
meaning:"Easy to appreciate and difficult to forget."
}
]
,

C:[
{word:"Charming",meaning:"She has a way of making people smile without even trying."},
{word:"Cheerful",meaning:"Her positive energy can brighten an ordinary day."},
{word:"Confident",meaning:"She carries herself with quiet self-assurance."},
{word:"Creative",meaning:"She brings her own unique touch to everything she does."},
{word:"Caring",meaning:"The little things she does often mean the most."}
],

D:[
{word:"Divya",meaning:"The reason this dictionary exists in the first place."},
{word:"Delightful",meaning:"Every conversation with her feels a little more enjoyable."},
{word:"Dreamy",meaning:"The kind of person who feels like a beautiful story."},
{word:"Dazzling",meaning:"She naturally stands out without needing attention."},
{word:"Dependable",meaning:"Someone people can trust and rely on."}
],

E:[
{word:"Elegant",meaning:"Grace shows in the smallest things she does."},
{word:"Energetic",meaning:"She brings life wherever she goes."},
{word:"Enchanting",meaning:"There is something effortlessly captivating about her."},
{word:"Expressive",meaning:"Even her expressions tell a story."},
{word:"Exceptional",meaning:"Never ordinary, always memorable."}
],

F:[
{word:"Funny",meaning:"She can make ordinary moments unforgettable."},
{word:"Friendly",meaning:"Easy to talk to and easy to like."},
{word:"Fearless",meaning:"She faces challenges with courage."},
{word:"Fresh",meaning:"Her presence always feels refreshing."},
{word:"Fantastic",meaning:"Simply wonderful in her own way."}
],

G:[
{word:"Genuine",meaning:"She never pretends to be someone she's not."},
{word:"Graceful",meaning:"Everything about her feels naturally elegant."},
{word:"Generous",meaning:"Kindness comes naturally to her."},
{word:"Glowing",meaning:"Her smile lights up her surroundings."},
{word:"Golden",meaning:"A rare person with a heart to match."}
],

H:[
{word:"Humorous",meaning:"She knows how to make people laugh."},
{word:"Honest",meaning:"Her sincerity makes her trustworthy."},
{word:"Heartwarming",meaning:"She makes people feel comfortable around her."},
{word:"Hopeful",meaning:"She brings positivity into difficult situations."},
{word:"Harmonious",meaning:"She adds balance wherever she goes."}
],

I:[
{word:"Inspiring",meaning:"She encourages others without realizing it."},
{word:"Intelligent",meaning:"Her thoughts and ideas leave an impression."},
{word:"Interesting",meaning:"There is always something worth discovering about her."},
{word:"Independent",meaning:"She confidently follows her own path."},
{word:"Irreplaceable",meaning:"No one else can quite take her place."}
],

J:[
{word:"Joyful",meaning:"Her happiness has a way of spreading to others."},
{word:"Jovial",meaning:"She makes conversations lively and enjoyable."},
{word:"Jewel",meaning:"A rare and valuable presence in people's lives."},
{word:"Jubilant",meaning:"She celebrates life's moments with enthusiasm."},
{word:"Just-right",meaning:"Perfectly herself, and that's enough."}
],

K:[
{word:"Kind",meaning:"She has a way of making people feel valued and understood."},
{word:"Knowledgeable",meaning:"There is always something interesting to learn from her."},
{word:"Keen",meaning:"She notices details that others often miss."},
{word:"Kaleidoscopic",meaning:"Her personality has many beautiful sides to discover."},
{word:"Kindhearted",meaning:"Her compassion shows through her actions."}
],

L:[
{word:"Lovely",meaning:"The kind of person people naturally appreciate."},
{word:"Lively",meaning:"She brings energy into every conversation."},
{word:"Light",meaning:"She brightens even the simplest moments."},
{word:"Likeable",meaning:"Easy to admire and difficult to dislike."},
{word:"Limitless",meaning:"Her potential goes far beyond what most people see."}
],

M:[
{word:"Magical",meaning:"Some things about her simply cannot be explained."},
{word:"Memorable",meaning:"People remember her long after meeting her."},
{word:"Motivating",meaning:"She inspires others to do better."},
{word:"Mature",meaning:"She handles situations with wisdom and balance."},
{word:"Mesmerizing",meaning:"There is something captivating about her presence."}
],

N:[
{word:"Nose Piercing",meaning:"A small detail that somehow makes her even more memorable."},
{word:"Natural",meaning:"She never needs to pretend to stand out."},
{word:"Nice",meaning:"Kindness seems to come naturally to her."},
{word:"Noble",meaning:"She treats people with respect and dignity."},
{word:"Noteworthy",meaning:"The little things about her deserve attention."}
],

O:[
{word:"Original",meaning:"She is completely herself and that's her strength."},
{word:"Optimistic",meaning:"She sees possibilities where others see problems."},
{word:"Outstanding",meaning:"She stands out without trying to."},
{word:"Open-minded",meaning:"She is willing to understand different perspectives."},
{word:"One-of-a-kind",meaning:"There is no one quite like her."}
],

P:[
{word:"Presence",meaning:"Her presence is felt even in silence."},
{word:"Positive",meaning:"She brings good energy wherever she goes."},
{word:"Playful",meaning:"She knows how to make life more fun."},
{word:"Patient",meaning:"She stays calm when others rush."},
{word:"Precious",meaning:"Some people become more valuable with time."}
],

Q:[
{word:"Quaint",meaning:"She has a charm that feels uniquely her own."},
{word:"Quick-witted",meaning:"She always seems to have the perfect response."},
{word:"Quality",meaning:"Everything about her feels genuine."},
{word:"Quietly-Confident",meaning:"She doesn't need attention to be noticed."},
{word:"Queenly",meaning:"She carries herself with grace and confidence."}
],

R:[
{word:"Rare",meaning:"People like her don't come around often."},
{word:"Radiant",meaning:"Her smile has a way of lighting things up."},
{word:"Reliable",meaning:"Someone others can count on."},
{word:"Remarkable",meaning:"She leaves an impression without trying."},
{word:"Refreshing",meaning:"Being around her feels easy and comfortable."}
],

S:[
{word:"Smile",meaning:"The kind of smile that can brighten someone's entire day."},
{word:"Sweet",meaning:"Her kindness shows in the little things she does."},
{word:"Spark",meaning:"She brings energy and excitement wherever she goes."},
{word:"Special",meaning:"There is something about her that is impossible to replace."},
{word:"Sincere",meaning:"Her honesty makes every conversation feel genuine."}
],

T:[
{word:"Thoughtful",meaning:"She remembers the small details that matter."},
{word:"Talented",meaning:"She has qualities that naturally stand out."},
{word:"Trustworthy",meaning:"Someone people feel comfortable relying on."},
{word:"Timeless",meaning:"Some qualities never go out of style."},
{word:"Treasured",meaning:"The kind of person people are grateful to know."}
],

U:[
{word:"Unique",meaning:"There is no one else quite like her."},
{word:"Understanding",meaning:"She listens without judging."},
{word:"Unforgettable",meaning:"People remember her long after they leave."},
{word:"Uplifting",meaning:"She has a way of making days feel better."},
{word:"Unmatched",meaning:"Her personality is entirely her own."}
],

V:[
{word:"Vibe",meaning:"The atmosphere somehow changes when she is around."},
{word:"Vibrant",meaning:"Full of life, energy and positivity."},
{word:"Valuable",meaning:"Her presence means more than she probably realizes."},
{word:"Versatile",meaning:"She can shine in many different situations."},
{word:"Virtuous",meaning:"Her character speaks for itself."}
],

W:[
{word:"Warm",meaning:"She makes people feel comfortable around her."},
{word:"Wonderful",meaning:"A simple word that describes her perfectly."},
{word:"Welcoming",meaning:"She has a way of making others feel included."},
{word:"Wise",meaning:"She often understands more than she says."},
{word:"Worthwhile",meaning:"Every conversation with her feels meaningful."}
],

X:[
{word:"X-Factor",meaning:"That special quality that makes her stand out."},
{word:"Xenial",meaning:"Friendly and welcoming to everyone she meets."},
{word:"Xtraordinary",meaning:"Ordinary rules don't seem to apply to her uniqueness."},
{word:"Xpressive",meaning:"Her expressions often say more than words."},
{word:"Xceptional",meaning:"Different in all the right ways."}
],

Y:[
{word:"Youthful",meaning:"She brings fresh energy wherever she goes."},
{word:"Yearned-for",meaning:"The kind of presence people look forward to."},
{word:"Yielding",meaning:"She knows when kindness matters most."},
{word:"Yare",meaning:"Quick-minded and ready for any conversation."},
{word:"Younique",meaning:"Because 'unique' alone doesn't fully describe her."}
],

Z:[
{word:"Zenith",meaning:"A reminder that some of the best things are saved for last."},
{word:"Zestful",meaning:"She approaches life with enthusiasm."},
{word:"Zippy",meaning:"Bringing energy and liveliness wherever she goes."},
{word:"Zealous",meaning:"Passionate about the things she cares about."},
{word:"Zircon",meaning:"A rare gem, just like the person this dictionary celebrates."}
]
};
for(let i = 65; i <= 90; i++){

let letter = String.fromCharCode(i);

let btn = document.createElement("div");

btn.className = "letter";

btn.innerText = letter;

btn.onclick = () => showLetter(letter);

lettersContainer.appendChild(btn);

}

function showLetter(letter){

const area = document.getElementById("dictionaryContent");

if(!dictionary[letter]){

area.innerHTML = `
<div class="entry">
<h3>${letter}</h3>
<p>No entries yet for this letter.</p>
</div>
`;

return;

}

let html = `<h2>${letter}</h2>`;

dictionary[letter].forEach(item => {

html += `
<div class="entry">
<h3>${item.word}</h3>
<p>${item.meaning}</p>
</div>
`;

});

area.innerHTML = html;

}

const words = [
"Divya",
"Smile",
"Presence",
"Aura",
"Humor",
"Kindness"
];

const dailyWord = document.getElementById("dailyWord");

if(dailyWord){
dailyWord.innerText =
words[Math.floor(Math.random()*words.length)];
}

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){
darkBtn.onclick = () => {
document.body.classList.toggle("dark");
};
}

const secretBtn = document.getElementById("secretBtn");

if(secretBtn){
secretBtn.onclick = () => {

let msg = document.getElementById("secretMessage");

if(msg){
msg.style.display =
msg.style.display === "block"
? "none"
: "block";
}

};
}