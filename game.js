// 개발자 테스트 모드
const DEBUG_MODE = false;

const titleScreen = document.getElementById("titleScreen");
const gameScreen = document.getElementById("gameScreen");
const startButton = document.getElementById("startButton");

const map = document.getElementById("map");
const hero = document.getElementById("hero");
const dialogueBox = document.getElementById("dialogueBox");
const speakerName = document.getElementById("speakerName");
const dialogueText = document.getElementById("dialogueText");
const fadeOverlay = document.getElementById("fadeOverlay");

let dialogueIndex = 0;
let dialogueActive = false;

const palaceDialogue = [
    {
        name: "왕",
        text: "오오, 용사여. 드디어 와 주었군."
    },
    {
        name: "왕",
        text: "지금 이 왕국은 마왕의 위협에 처해 있다네."
    },
    {
        name: "왕",
        text: "부디 마왕을 물리치고 왕국에 평화를 되찾아 주게."
    },
    {
        name: "용사",
        text: "알겠습니다. 저에게 맡겨 주십시오!"
    },
    {
        name: "왕",
        text: "우선 왕국 밖에 있는 작은 마을로 향하게."
    }
];

startButton.addEventListener("click", () => {
    // SFX: 게임 시작 버튼
    playStartSound();

    // BGM: 왕궁
    playBGM("palace", 0.2);
    startButton.disabled = true;

    titleScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    fadeOverlay.style.transition = "none";
fadeOverlay.style.opacity = "1";

    setHeroNickname(1);
    hero.classList.remove("hidden");
    hero.style.top = "110%";

    void fadeOverlay.offsetWidth;

    walkToKing();

    setTimeout(() => {
        fadeOverlay.style.transition = "opacity 1.2s";
        fadeOverlay.style.opacity = "0";
    }, 100);
});

function walkToKing() {
    let position = 110;
    let frame = 0;

    const isVeteran =
    hero.style.backgroundImage.includes(
        "hero8_sprite_aligned.webp"
    );

const frames = isVeteran
    ? [0, 50, 100, 50]
    : [25.7, 50, 74.3, 50];

    const movement = setInterval(() => {
        position -= 0.5;
        hero.style.top = position + "%";

        if (position <= 59) {
            clearInterval(movement);
            clearInterval(animation);

            hero.style.backgroundPosition = "50% 100%";

            setTimeout(() => {
                dialogueActive = true;
                showDialogue();
            }, 500);
        }
    }, 25);

    const animation = setInterval(() => {
        frame = (frame + 1) % frames.length;

        hero.style.backgroundPosition =
            frames[frame] + "% 100%";
    }, 150);
}

function showDialogue() {
    const line = palaceDialogue[dialogueIndex];
    const kingBubble = document.getElementById("kingBubble");

    dialogueBox.classList.remove("hidden");
    speakerName.textContent = line.name;
    dialogueText.textContent = line.text;
// SFX: 왕궁 대화 목소리
if (line.name === "왕") {
    playCharacterVoice("king", line.text);
} else if (line.name === "용사") {
    playHeroVoice(1, line.text);
}
    kingBubble.classList.add("hidden");

    if (line.name === "왕") {
        kingBubble.classList.remove("hidden");
        kingBubble.classList.remove("bubbleBounce");

        void kingBubble.offsetWidth;

        kingBubble.classList.add("bubbleBounce");
    }

    if (line.name === "용사") {
        hero.classList.remove("heroBounce");

        void hero.offsetWidth;

        hero.classList.add("heroBounce");
    }
}

gameScreen.addEventListener("click", () => {
    if (!dialogueActive) return;

    stopHeroVoice();

    dialogueIndex++;

    if (dialogueIndex < palaceDialogue.length) {
        showDialogue();
    } else {
        dialogueActive = false;
        dialogueBox.classList.add("hidden");
        goToVillage();
    }
});

function goToVillage() {
    document.getElementById("homeObjects")
    .classList.add("hidden");
    document.getElementById("kingBubble")
        .classList.add("hidden");

    fadeOverlay.style.opacity = "1";

    setTimeout(() => {
        map.style.backgroundImage =
            'url("images/bg_village.webp")';
            // BGM: 스타트 마을
playBGM("village", 0.2);
        hero.classList.add("villageHero");
        hero.classList.remove("heroBounce");
        hero.classList.remove("hidden");

        hero.style.left = "50%";
        hero.style.top = "110%";
        hero.style.backgroundPosition = "50% 100%";

        fadeOverlay.style.opacity = "0";

        setTimeout(walkThroughVillage, 700);
    }, 600);
}
const heroNicknames = [
    "용사123",
    "벽에비비는중",
    "스페이스바고장남",
    "달성률99퍼",
    "가방좀늘려줘",
    "세계기록갱신중",
    "대사스킵안함",
    "이겜만5000시간"
];

function setHeroNickname(number) {
    currentVoiceHero = number;
    document.getElementById("heroName").textContent =
        heroNicknames[number - 1];
}
function openChest() {
    const chest = document.getElementById("chest");

    chest.style.backgroundPosition = "82% 65%";

    // SFX: 상자 열리는 효과음
    playSFX("chest.mp3", 0.5);

    // SFX: 짤랑짤랑 동전 획득 효과음
    setTimeout(playCoinSound, 1100);
}
async function heroLookAround() {
    dialogueBox.classList.add("hidden");
    hero.classList.remove("heroDoubleBounce");
    hero.classList.remove("heroBounce");

    hero.style.transition = "none";
    hero.style.backgroundSize = "512% 330%";
    hero.style.backgroundPosition = "50% 46.5%";

    // 왼쪽 보기
    hero.style.transform =
        "translate(-50%, -100%) scaleX(-1)";
    document.getElementById("heroName").style.scale = "-1 1";

    await new Promise(resolve => setTimeout(resolve, 400));

    // 오른쪽 보기
    hero.style.transform =
        "translate(-50%, -100%) scaleX(1)";
    document.getElementById("heroName").style.scale = "1 1";

    await new Promise(resolve => setTimeout(resolve, 400));

    // 다시 왼쪽 보기
    hero.style.transform =
        "translate(-50%, -100%) scaleX(-1)";
    document.getElementById("heroName").style.scale = "-1 1";
}
let score = 0;
// 마왕성에 도착할 용사 번호 기록
let successfulHeroes = [];

// 성공 가능한 용사 목록
const endingHeroNumbers = [1, 2, 3, 4, 5, 7, 8];
const npcAnswers = [
    "이곳은 스타트 마을입니다.",
    "좋은 날씨군요.",
    "저는 아무것도 모릅니다.",
    "마을 사람들에게 물어보세요.",
    "신의 가호가 함께하기를."
];

function showChoices(heroNumber, question, correctAnswer, reactions = []) {
    return new Promise(resolve => {

        const choiceScreen =
            document.getElementById("choiceScreen");

        const choiceButtons =
            document.getElementById("choiceButtons");

        document.getElementById("choiceHeroName")
            .textContent = heroNicknames[heroNumber - 1];

        const choiceImage =
    document.getElementById("choiceHeroImage");

if (heroNumber === 2) {
    choiceImage.src = "images/hero2_normal.webp";
} else {
    choiceImage.src = `images/hero${heroNumber}.webp`;
}

        document.getElementById("choiceQuestion")
            .textContent = question;
// TODO FIX: 질문 길이에 따른 글자 크기 자동 조절
        choiceButtons.innerHTML = "";

        hero.classList.add("hidden");
        dialogueBox.classList.add("hidden");
        choiceScreen.classList.remove("hidden");
        // SFX: 선택지 화면 등장
    playChoiceOpenSound();
        
        // 3일차 점프충 일러스트 애니메이션
if (heroNumber === 3) {

    choiceImage.classList.add("portraitJump");
    startPortraitJump(choiceImage);

} else {

    choiceImage.classList.remove("portraitJump");
    stopPortraitJump();
}

        npcAnswers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.className = "choiceButton";
            button.textContent = answer;
            // SFX: 선택지에 마우스를 올렸을 때
            // SFX: 마우스 사용 환경에서만 호버 효과음
            button.addEventListener("mouseenter", () => {
                if (window.matchMedia("(hover: hover)").matches) {
                    playHoverSound();
                }
            });

            button.addEventListener("click", async event => {
            event.stopPropagation();

            // SFX: 선택지 클릭
            playConfirmSound();

            stopHeroVoice();
                const isCorrect =
                    index + 1 === correctAnswer;

                if (isCorrect && !successfulHeroes.includes(heroNumber)) {
    successfulHeroes.push(heroNumber);
    score = successfulHeroes.length;
}

                console.log("현재 점수:", score);

               if (heroNumber === 2) {

    if (!isCorrect) {
    choiceImage.src = "images/hero2_excited.webp";
}

    document.getElementById("choicePanel")
        .style.visibility = "hidden";

    if (isCorrect) {
        await heroSpeak("아... 그냥 시작 마을 안내 NPC구나.");

        await heroSpeak("여기까지 이스터에그를 넣을 정도로 개발자가 부지런하진 않겠지.");
    } else {
        await heroSpeak("역시 뭔가 있어!!!");
    }

    document.getElementById("choicePanel")
        .style.visibility = "visible";
}

stopPortraitJump();
choiceImage.classList.remove("portraitJump");

choiceScreen.classList.add("hidden");
hero.classList.remove("hidden");

                if (reactions[index]) {
    await narratorSpeak(reactions[index]);
}

resolve(isCorrect);
            });

            choiceButtons.appendChild(button);
        });
    });
}
// 마왕 침공까지 남은 날짜
let remainingDays = 8;

async function nextDay(keepBlack = false) {

    // BGM: 기존 음량 저장 및 페이드아웃
    const previousVolume = currentBGM
        ? currentBGM.volume : 0;

    fadeBGM(0, 800);

    const nextDayText =
        document.getElementById("nextDayText");

    dialogueBox.classList.add("hidden");

    // 화면 암전
    fadeOverlay.style.transition = "opacity 0.8s";
    fadeOverlay.style.opacity = "1";

    await new Promise(resolve => setTimeout(resolve, 800));

    // 다음 날 문구 등장
    remainingDays = Math.max(0, remainingDays - 1);

    nextDayText.textContent = remainingDays > 0
        ? `마왕 침공까지\nD-${remainingDays}`
        : "마왕 침공까지\nD-DAY";

        // 날짜별 위험 연출 초기화
        nextDayText.classList.remove("dangerDay", "finalDay");

        // D-1 불길한 붉은빛
        if (remainingDays === 1) {
            nextDayText.classList.add("dangerDay");
        }

        // D-DAY 강렬한 경고 연출
        if (remainingDays === 0) {
            nextDayText.classList.add("finalDay");
        }

    nextDayText.style.opacity = "1";

    // SFX: 남은 날짜에 따른 전환 효과음
    if (remainingDays <= 1) {

        playGameTone(220, 110, 1.8, 0.25, "triangle");
        playGameTone(233, 116, 1.8, 0.18, "triangle");
        playGameTone(440, 220, 1.5, 0.06, "sine");

    } else {
        playNextDaySound();
    }

    await new Promise(resolve => setTimeout(resolve, 2100));

    // 문구 사라짐
    nextDayText.style.opacity = "0";

    await new Promise(resolve => setTimeout(resolve, 600));

    // 상자 초기화
    document.getElementById("chest")
        .style.backgroundPosition = "18% 65%";
// 망가진 가구 초기화
document.querySelectorAll(".furniture.damaged")
    .forEach(item => {
        item.classList.remove("damaged");
    });

    // 화면 밝아짐 (마왕성 전환 시에는 검은 화면 유지)
if (!keepBlack) {
    fadeOverlay.style.opacity = "0";
    // BGM: 새로운 하루 시작 페이드인
    fadeBGM(previousVolume, 800);

    await new Promise(resolve => setTimeout(resolve, 800));
}
}

async function searchEasterEgg(text) {
    const bubble = document.getElementById("heroBubble");

    bubble.textContent = text;
    bubble.style.scale =
        document.getElementById("heroName").style.scale || "1 1";

    bubble.classList.remove("hidden");

    // SFX: 2일차 용사 말풍선 목소리
    playHeroVoice(2, text);

    for (let i = 0; i < 1; i++) {

        // SFX: 이스터에그 탐색 뽀잉뽀잉 효과음
playSearchBounce();

        hero.classList.remove("heroDoubleBounce");
        void hero.offsetWidth;
        hero.classList.add("heroDoubleBounce");

        await new Promise(resolve => setTimeout(resolve, 600));
    }

    stopHeroVoice();

    hero.classList.remove("heroDoubleBounce");
    bubble.classList.add("hidden");
}

async function narratorSpeak(text) {
    dialogueBox.classList.remove("hidden");
    speakerName.textContent = "내레이터";
    dialogueText.textContent = text;

    // SFX: 내레이터 전용 대사 출력음
    playCharacterVoice("narrator", text);

    await new Promise(resolve => {
        gameScreen.addEventListener("click", resolve, {
            once: true
        });
    });

    stopHeroVoice();

    dialogueBox.classList.add("hidden");
}
async function npcSpeak(text) {
    dialogueBox.classList.remove("hidden");
    speakerName.textContent = "NPC";
    dialogueText.textContent = text;

    // SFX: NPC 전용 대사 출력음
playCharacterVoice("thought", text);

    await new Promise(resolve => {
        gameScreen.addEventListener("click", resolve, {
            once: true
        });
    });

    stopHeroVoice();

    dialogueBox.classList.add("hidden");
}
async function heroSpeak(text) {
    dialogueBox.classList.remove("hidden");
    speakerName.textContent = "용사";
    dialogueText.textContent = text;
// 용사 전용 대사 출력음
playHeroVoice(currentVoiceHero, text);

    hero.classList.remove("heroDoubleBounce");
    void hero.offsetWidth;
    hero.classList.add("heroDoubleBounce");

    await new Promise(resolve => {
        gameScreen.addEventListener("click", resolve, {
            once: true
        });
    });
stopHeroVoice();

    hero.classList.remove("heroDoubleBounce");
    dialogueBox.classList.add("hidden");
}
async function walkThroughVillage() {
    await moveHero(50, 79, "up", 1500);

    const villageLines = [
        "여기가 스타트 마을이구나!",
        "기본 파밍부터 해야지 히히."
    ];

    dialogueBox.classList.remove("hidden");
    speakerName.textContent = "용사";

    for (const text of villageLines) {
        dialogueText.textContent = text;
    // SFX: 마을 입장 용사 목소리
    playHeroVoice(1, text);

        hero.classList.remove("heroDoubleBounce");
        void hero.offsetWidth;
        hero.classList.add("heroDoubleBounce");

        await new Promise(resolve => {
            gameScreen.addEventListener(
                "click", resolve, { once: true }
            );
        });
    }
stopHeroVoice();
    dialogueBox.classList.add("hidden");
    hero.classList.remove("heroDoubleBounce");

    await moveHero(19, 79, "left", 2500);
    await moveHero(19, 70, "up", 600);

    enterHome();
}

function moveHero(targetX, targetY, direction, duration) {
    return new Promise(resolve => {
        const isVeteran =
    hero.style.backgroundImage.includes(
        "hero8_sprite_aligned.webp"
    );
        let frame = 0;
if (hero.style.backgroundImage.includes("hero7_sprite.webp")) {
    hero.classList.add("day7Walking");
}
        const frames = isVeteran
    ? [0, 50, 100, 50]
    : [25.7, 50, 74.3, 50];

        let row = 100;

hero.style.backgroundSize = "512% 270%";
// 5일차 용사 뒷모습 잘림 보정
if (hero.style.backgroundImage.includes("hero5_sprite.webp")) {
    hero.style.backgroundSize = "512% 255%";
}

if (direction === "left" ||
    direction === "right") {

    row = 46.5;
    hero.style.backgroundSize = "512% 330%";

    // 3일차 용사 전용 스프라이트 보정
    if (hero.classList.contains("heroJumpLoop")) {
        row = 46.5;
        hero.style.backgroundSize = "512% 355%";
    }
}

if (direction === "down") {
    row = 0;
    hero.style.backgroundSize = "512% 330%";
}
// 8일차 고인물 전용 정렬 스프라이트
if (isVeteran) {

    hero.style.backgroundSize = "300% 300%";

    if (direction === "up") {
        row = 100;
    } else if (direction === "down") {
        row = 0;
    } else {
        row = 50;
    }
}
        const facing =
            direction === "left" ? -1 : 1;

        hero.style.transform =
            `translate(-50%, -100%) scaleX(${facing})`;
        document.getElementById("heroName").style.scale =
             `${facing} 1`;
        hero.style.backgroundPosition =
            `50% ${row}%`;

        hero.style.transition =
            `left ${duration}ms linear,
             top ${duration}ms linear`;

        void hero.offsetWidth;

        hero.style.left = targetX + "%";
        hero.style.top = targetY + "%";

        const animation = setInterval(() => {
            frame = (frame + 1) % frames.length;

            hero.style.backgroundPosition =
                `${frames[frame]}% ${row}%`;
        }, 150);

        setTimeout(() => {
            clearInterval(animation);

            hero.style.transition = "none";
            hero.style.backgroundPosition =
                `50% ${row}%`;
hero.classList.remove("day7Walking");
            resolve();
        }, duration);
    });
}

function enterHome(startDay = 1) {
    fadeOverlay.style.opacity = "1";

    setTimeout(() => {
        map.style.backgroundImage =
            'url("images/bg_home.webp")';
            // BGM: NPC 집
playBGM("home", 0.15);
document.getElementById("homeObjects")
    .classList.remove("hidden");
        hero.classList.remove("villageHero");
        hero.classList.add("homeHero");

        hero.style.left = "50%";
        hero.style.top = "110%";
        hero.style.transform =
            "translate(-50%, -100%)";

        fadeOverlay.style.opacity = "0";

        setTimeout(async () => {

    // 개발자 모드: 3일차부터 바로 시작
    if (startDay === 3) {
        hero.classList.add("hidden");
        await day3();
        return;
    }

    if (startDay === 4) {
    hero.classList.add("hidden");
    await day4();
    return;
}
if (startDay === 5) {
    hero.classList.add("hidden");
    await day5();
    return;
}
if (startDay === 6) {
    hero.classList.add("hidden");
    await day6();
    return;
}
if (startDay === 7) {

    hero.classList.add("hidden");

    await day7();

    return;
}
if (startDay === 8) {

    hero.classList.add("hidden");

    await day8();

    return;
}

// 1일차 진행
if (startDay === 1) {

    // SFX: 현관문 쾅
    playSFX("slam.mp3", 0.65);

    setHeroNickname(1);
    hero.classList.remove("hidden");

    await moveHero(50, 80, "up", 1000);
        await heroSpeak("우와 요즘은 NPC 집도 잘 꾸며놓는구나??");
        await heroLookAround();
        await heroSpeak("우와 상자다 상자!");
        await heroSpeak("저기 기본템들 있는건가?");
        await moveHero(25, 87, "left", 650);

        openChest();

// 효과음 재생 시간 (2초)
await new Promise(resolve => setTimeout(resolve, 2000));

// NPC 속마음
await npcSpeak("(...그거 내 생활비인데...)");

// 용사가 오른쪽으로 휙 돌아보기
hero.style.transform =
    "translate(-50%, -100%) scaleX(1)";

document.getElementById("heroName").style.scale = "1 1";

// 1초 동안 정적
await new Promise(resolve => setTimeout(resolve, 1000));
await heroSpeak("아, 이제 슬슬 마왕 잡으러 가야겠네요.");
await heroSpeak("근데 그냥 출발하면 뭔가 주인공 같지가 않잖아요?");
await heroSpeak("마지막으로 좀 웅장하게 배웅해 주실래요?");
// SFX: 축하 팡파르 효과음
playAchievementSound();

await narratorSpeak("축하합니다! 생활비를 도둑맞으셨군요!");

await narratorSpeak("하지만 어쩌겠어요? 당신은 고작 스타트 마을의 NPC인걸요.");

await narratorSpeak("당신에게 허락된 대사는 단 다섯 개뿐입니다.");

await narratorSpeak("그 얼마 안 되는 대사 중에서 알맞은 대답을 골라 용사의 모험을 도와주세요!");

await narratorSpeak("설마 이것도 못 하시겠어요?");
const isCorrect = await showChoices(
    1,
    "그냥 출발하면 뭔가 주인공 같지가 않잖아요? 마지막으로 좀 웅장하게 배웅해 주실래요?",
    5,
    [
        "떠나려는 사람에게 출발지를 알려주셨습니다.",
        "마왕과의 결전을 앞두고 날씨 이야기를 하시는군요.",
        "배웅하는 방법조차 모르시는군요.",
        "배웅마저 남에게 떠넘기셨습니다.",
        "드디어 NPC다운 대사를 하셨군요!"
    ]
);

if (isCorrect) {
    await heroSpeak("크으~ 역시 이 맛에 RPG 하지!");
    await heroSpeak("그럼 마왕을 물리치고 돌아오겠습니다!");
} else {
    await heroSpeak("어라? 아직 출발 이벤트가 안 뜨네.");
    await heroSpeak("마을에서 빼먹은 이벤트가 있나? 다시 싹 돌아봐야겠다!");
}

// 용사가 현관으로 이동
await moveHero(50, 87, "right", 800);
await moveHero(50, 110, "down", 900);

hero.classList.add("hidden");

// SFX: 현관문 닫히는 소리
playSFX("slam.mp3", 0.55, 1.15);

// 용사가 집을 나간 후 1초 대기
await new Promise(resolve => setTimeout(resolve, 1000));

if (!isCorrect) {

    // SFX: 용사가 마을 전체를 뒤지는 우당탕쿵탕 효과음
    playOutsideChaos();

    await new Promise(resolve => setTimeout(resolve, 4900));

    await narratorSpeak("와우~ㅋ 대사 다섯 개로도 이런 대참사를 일으킬 수 있군요!");
    await narratorSpeak("더 많은 대사를 드렸으면 큰일 날 뻔했어요!");
}
await nextDay();

} // 1일차 진행 종료

hero.classList.add("hidden");

// 2일차 진행
await npcSpeak("(어제는 운이 좀 나빴던 거겠지.)");
await npcSpeak("(으음. 자, 오늘은 제대로 한번 쉬어볼까.)");

await new Promise(resolve => setTimeout(resolve, 1000));

// TODO SFX: 문이 거칠게 열리는 쾅 효과음
playSFX("slam.mp3", 0.65);

// 두 번째 용사 설정
setHeroNickname(2);

hero.style.backgroundImage = 'url("images/hero2_sprite.webp")';
hero.style.transition = "none";
hero.style.left = "50%";
hero.style.top = "110%";
hero.style.transform = "translate(-50%, -100%)";

document.getElementById("heroName").style.scale = "1 1";

hero.classList.remove("hidden");

// 용사가 집 안으로 들어옴
await moveHero(50, 80, "up", 600);

// 침대 조사
await moveHero(15, 70, "left", 400);
await searchEasterEgg("여긴가?");

// 싱크대 조사
await moveHero(82, 55, "right", 650);
await searchEasterEgg("아니 여기?");

// 상자 조사
await moveHero(23, 87, "left", 600);
await searchEasterEgg("아닌가 여기?");

// 개밥그릇 조사
await moveHero(88, 90, "right", 600);
await searchEasterEgg("설마 여기??");

// 화분 조사
await moveHero(36, 53, "left", 500);
await searchEasterEgg("어딨지??");

await npcSpeak("(뭐 하는 놈이지?)");

// NPC 앞으로 이동
await moveHero(48, 65, "right", 300);
await heroSpeak("보통 이런 평범한 마을에 이스터에그가 숨어 있거든요.");

await heroSpeak("특히 의미심장한 대사를 하는 NPC가 있으면 거의 확정이에요!");

await heroSpeak("혹시 저한테 숨기고 있는 거 없으세요?");

const isCorrect2 = await showChoices(
    2,
    "특히 의미심장한 대사를 하는 NPC가 있으면 거의 확정이에요! 혹시 저한테 숨기고 있는 거 없으세요?",
    1,
    [
        "지극히 평범한 마을 소개입니다. 이번에는 오히려 도움이 될지도 모르겠군요.",
        "갑작스럽게 화제를 전환하셨습니다. 수상하군요.",
        "무언가를 숨기는 사람들이 자주 사용하는 표현입니다.",
        "조사 범위를 확대해 주셨습니다.",
        "상당히 의미심장한 말씀을 하셨군요."
    ]
);
if (isCorrect2) {

    await moveHero(50, 80, "down", 400);
    await moveHero(50, 110, "down", 400);

    hero.classList.add("hidden");

    // SFX: 현관문 닫히는 소리
    playSFX("slam.mp3", 0.55, 1.15);

    await new Promise(resolve => setTimeout(resolve, 1000));

    await narratorSpeak("개발자의 성실성이 의심받았습니다.");

    await npcSpeak("(아무튼 살았다.)");

} else {

    // 책장 뒤지기
    await moveHero(27, 53, "left", 250);
    await searchEasterEgg("여기?!");

    // SFX: 책이 우르르 떨어지는 효과음
    playFurnitureSound("bookshelf");

    document.getElementById("bookshelf")
        .classList.add("damaged");

    // 침대 뒤지기
    await moveHero(15, 70, "left", 250);
    await searchEasterEgg("여기인가?!");

    // TODO SFX: 가구가 넘어지는 쿵 효과음
    playFurnitureSound("bed");
    document.getElementById("bed")
        .classList.add("damaged");

    // 화분 뒤지기
    await moveHero(36, 53, "right", 250);
    await searchEasterEgg("아니 여기?!");

    // TODO SFX: 화분이 깨지는 쨍그랑 효과음
    playFurnitureSound("plant");
    document.getElementById("plant")
        .classList.add("damaged");

    // 식탁 밑 조사
    await moveHero(74, 90, "right", 350);
    await searchEasterEgg("어딨어?!");

    // TODO SFX: 식탁이 덜컹거리는 효과음
    playFurnitureSound("table");
    document.getElementById("table")
        .classList.add("damaged");

    // 벽을 따라 빠르게 이동
    await moveHero(92, 65, "right", 250);
    await moveHero(92, 45, "up", 200);
    await moveHero(8, 45, "left", 450);
    await moveHero(8, 80, "down", 250);

    await heroSpeak("아! 다른 집에도 뭔가 있을지도 몰라!");

    // 용사 퇴장
await moveHero(50, 87, "right", 300);
await moveHero(50, 110, "down", 300);

hero.classList.add("hidden");

// SFX: 현관문 닫히는 소리
playSFX("slam.mp3", 0.55, 1.15);

await new Promise(resolve => setTimeout(resolve, 1000));

    // SFX: 집 밖 개난장판 효과음
playOutsideChaos();

await new Promise(resolve => setTimeout(resolve, 4900));

    await narratorSpeak("발견된 이스터에그는 총 0개입니다.");

    await narratorSpeak("발견된 재산 피해는 상당합니다.");

    await npcSpeak("(개발자 나와.)");
}

// 3일차 시작
await nextDay();
await day3();

        }, 700);
    }, 600);
}


// ========================================
// 3일차 - 스페이스바고장남
// ========================================

async function day3() {

    await npcSpeak("(오늘은 제발 평범한 사람이 왔으면...)");

    await new Promise(resolve => setTimeout(resolve, 1000));

    // TODO SFX: 문 열리는 효과음
    playSFX("slam.mp3", 0.65);

    setHeroNickname(3);

    hero.style.backgroundImage =
        'url("images/hero3_sprite.webp")';

    hero.style.transition = "none";
    hero.style.left = "50%";
    hero.style.top = "110%";
    hero.style.transform = "translate(-50%, -100%)";

    document.getElementById("heroName").style.scale = "1 1";

    hero.classList.remove("hidden");

    // 등장부터 무한 점프
    startHeroJump();

    await moveHero(50, 80, "up", 800);
    await moveHero(48, 65, "up", 500);

    // NPC 앞에서 계속 점프
    await new Promise(resolve => setTimeout(resolve, 1500));

await npcSpeak("(쟤는 또 왜 저래.)");

await heroSpeak("아ㅋㅋ 점프하면서 이동하는 게 더 빠르거든요.");

await narratorSpeak("일반 이동과 속도가 동일합니다.");

await heroSpeak("근데 여기 지형은 좀 답답하네요.");

await heroSpeak("어디 신나게 뛰어다닐만한 곳 없나?");

    // 선택지 화면
   const isCorrect3 = await showChoices(
    3,
    "근데 여기 지형은 좀 답답하네요.\n어디 신나게 뛰어다닐만한 곳 없나?",
    2,
    [
        "초보자 연습 장소로 적합하겠군요.",
        "야외 활동을 권장하셨습니다. 현명하시군요.",
        "저도 저 행동은 이해하기 어렵습니다.",
        "새로운 점프 연습 장소를 추천하셨습니다.",
        "신께서도 저렇게 뛰어다니지는 않으실 겁니다."
    ]
);

    if (isCorrect3) {

        // 정답 선택
        await heroSpeak("오! 그럼 밖에서 연습해야겠다ㅋㅋ");

        // 폴짝폴짝 퇴장
        await moveHero(50, 85, "down", 600);
        await moveHero(50, 110, "down", 800);

        stopHeroJump();
        hero.classList.add("hidden");

        // SFX: 현관문 닫히는 소리
        playSFX("slam.mp3", 0.55, 1.15);

        await new Promise(resolve => setTimeout(resolve, 1000));

        await narratorSpeak(
            "용사가 일반적인 이동 속도로 마을을 벗어나고 있습니다."
        );
await npcSpeak("(끝까지 뛰네.)");

    } else {

        // 오답 선택
        await heroSpeak("에이, 그냥 여기서 연습해야겠다.");

        // 침대 위로 돌진
await moveHero(14, 55, "left", 270);
furnitureImpact("bed");

// 책장으로 돌진
await moveHero(27, 48, "right", 220);
furnitureImpact("bookshelf");

// 화분으로 돌진
await moveHero(36, 48, "right", 190);
furnitureImpact("plant");

// 식탁으로 돌진
await moveHero(74, 65, "right", 300);
furnitureImpact("table");

// TODO SFX: 밥그릇이 바닥에 떨어지는 달그락 효과음
playFurnitureSound("petBowl");

document.getElementById("petBowl")
    .classList.add("damaged");

// 의자로 돌진
await moveHero(74, 59, "up", 220);
furnitureImpact("chair");

// 냉장고로 돌진
await moveHero(68, 45, "left", 220);
furnitureImpact("fridge");

// 집 안을 정신없이 가로지르기
await moveHero(90, 80, "right", 270);
await moveHero(10, 80, "left", 340);
await moveHero(90, 50, "right", 340);
await moveHero(50, 85, "left", 270);

// TODO SFX: 연속 우당탕탕 효과음
await heroSpeak("아ㅋㅋ 여기 충돌 판정 이상하네.");

await npcSpeak("(니가 이상한 거야!!!!!!!!)");
        // 용사 퇴장
        await moveHero(50, 87, "left", 500);
        await moveHero(50, 110, "down", 600);

        stopHeroJump();
        hero.classList.add("hidden");

        // SFX: 현관문 닫히는 소리
        playSFX("slam.mp3", 0.55, 1.15);

        await new Promise(resolve => setTimeout(resolve, 1000));

// SFX: 집 밖 점프충 개난장판
playOutsideChaos();

// SFX: 집 밖 광란의 불규칙 점프음
let jumpDelay = 0;

while (jumpDelay < 4500) {
    setTimeout(() => {
        playJumpSound(true);
    }, jumpDelay);

    jumpDelay += 80 + Math.random() * 170;
}

await new Promise(resolve => setTimeout(resolve, 4900));

await narratorSpeak("점프 숙련도가 상승했습니다.");

await narratorSpeak("물론 그런 시스템은 존재하지 않습니다.");

await npcSpeak("(……)");
    }

await nextDay();
await day4();
}
// SFX: 점프 애니메이션 동기화
function onHeroJumpAnimation(event) {
    if (event.target !== hero) return;
    if (!hero.classList.contains("heroJumpLoop")) return;

    playJumpSound();
}

function startHeroJump() {
    hero.removeEventListener(
        "animationiteration", onHeroJumpAnimation
    );

    hero.classList.add("heroJumpLoop");

    // SFX: 첫 점프 효과음
    playJumpSound();

    // SFX: 점프 애니메이션 반복에 맞춰 재생
    hero.addEventListener(
        "animationiteration", onHeroJumpAnimation
    );
}

function stopHeroJump() {
    hero.classList.remove("heroJumpLoop");

    // SFX: 점프 효과음 반복 중단
    hero.removeEventListener(
        "animationiteration", onHeroJumpAnimation
    );
}
let portraitJumpTimer = null;

function startPortraitJump(image) {

    clearInterval(portraitJumpTimer);

    let jumping = true;

    image.src = "images/hero3.webp";

    portraitJumpTimer = setInterval(() => {

        jumping = !jumping;

        image.src = jumping
            ? "images/hero3.webp"
            : "images/hero3_pose.webp";

    }, 225);
}

function stopPortraitJump() {

    clearInterval(portraitJumpTimer);
    portraitJumpTimer = null;
}
function furnitureImpact(id) {

    // TODO SFX: 가구 충돌 쿵쾅 효과음
    playFurnitureSound(id);

    document.getElementById(id)
        .classList.add("damaged");

    map.classList.remove("impactShake");

    void map.offsetWidth;

    map.classList.add("impactShake");
}
// 개발자 전용 날짜 선택 메뉴
function createDebugMenu() {
    if (!DEBUG_MODE) return;

    const menu = document.createElement("div");
    menu.id = "debugMenu";

    menu.innerHTML = "<p>DEBUG MODE</p>";

    const dayNames = [
        "정석 용사",
        "이스터에그 탐색러",
        "점프충",
        "도전과제 수집러",
        "인벤토리 부족",
        "스피드러너",
        "대화 반복충",
        "고인물"
    ];

    dayNames.forEach((name, index) => {
        const day = index + 1;
        const button = document.createElement("button");

        button.textContent = `${day}일차 - ${name}`;

        // 아직 제작하지 않은 날짜 비활성화
        button.disabled = day > 8;

        button.addEventListener("click", event => {
            event.stopPropagation();
            debugStartDay(day);
        });

        menu.appendChild(button);
    });
// ========================================
// 엔딩 테스트용 강제 점수 설정
// ========================================

const endingTest = document.createElement("div");
endingTest.id = "endingDebug";

endingTest.innerHTML = `
    <p>ENDING TEST</p>
    <div id="endingDebugScore">강제 점수: 0 / 7</div>
`;

const selectedHeroes = new Set();

const scoreDisplay =
    endingTest.querySelector("#endingDebugScore");

endingHeroNumbers.forEach(number => {

    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.addEventListener("change", () => {

        if (checkbox.checked) {
            selectedHeroes.add(number);
        } else {
            selectedHeroes.delete(number);
        }

        scoreDisplay.textContent =
            `강제 점수: ${selectedHeroes.size} / 7`;
    });

    label.appendChild(checkbox);

    label.append(
        `${number}일차 - ${dayNames[number - 1]}`
    );

    endingTest.appendChild(label);
});

const endingButton = document.createElement("button");

endingButton.textContent = "마왕성 바로 시작";

endingButton.addEventListener("click", event => {

    event.stopPropagation();

    successfulHeroes = [...selectedHeroes]
        .sort((a, b) => a - b);

    score = successfulHeroes.length;

    titleScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    startDemonCastle();
});

endingTest.appendChild(endingButton);
menu.appendChild(endingTest);
    titleScreen.appendChild(menu);
}

function debugStartDay(day) {
    titleScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    dialogueBox.classList.add("hidden");

    enterHome(day);
}

createDebugMenu();
// 도전과제 달성 연출
async function showAchievement(name, description, hidden = false) {

    // SFX: 도전과제 달성 효과음
playAchievementSound();

    const popup = document.createElement("div");
    popup.className = "achievementPopup";

    popup.innerHTML = `
        <div class="achievementIcon">🏆</div>
        <div>
            <div class="achievementTitle">
                ${hidden ? "히든 도전과제 달성!" : "도전과제 달성!"}
            </div>
            <div class="achievementName">${name}</div>
            <div class="achievementDescription">
                ${description}
            </div>
        </div>
    `;

    gameScreen.appendChild(popup);

// 클릭하거나 2.5초가 지나면 팝업 닫기
await new Promise(resolve => {

    const timer = setTimeout(closePopup, 2500);

    function closePopup(event) {

        if (event) {
            event.stopPropagation();
        }

        clearTimeout(timer);

        gameScreen.removeEventListener("click", closePopup);

        resolve();
    }

    gameScreen.addEventListener("click", closePopup);
});

popup.remove();
}
// ========================================
// 4일차 - 도전과제 수집러
// ========================================

async function day4() {

    await new Promise(resolve => setTimeout(resolve, 1000));
await npcSpeak("(오늘은 아무것도 안 하고 쉬어야지.)");

await npcSpeak("(아무것도 안 하는 건 자신 있거든.)");
    // TODO SFX: 문 열리는 효과음
    playSFX("slam.mp3", 0.65);

    setHeroNickname(4);

    hero.style.backgroundImage = 'url("images/hero4_sprite.webp")';
    hero.style.transition = "none";
    hero.style.left = "50%";
    hero.style.top = "110%";
    hero.style.transform = "translate(-50%, -50%)";

    document.getElementById("heroName").style.transform = "scaleX(1)";

    hero.classList.remove("hidden");

    // 용사 등장
    await moveHero(50, 80, "up", 800);
    await moveHero(48, 65, "up", 500);

    // 용사와 대화
    await heroSpeak("아~ 히든 업적 하나만 더 깨면 되는데.");

    await heroSpeak("「쓸모없는 대화」라는 업적이거든요.");

    await heroSpeak("공략도 안 나와 있고, 지금까지 만난 NPC들은 전부 뭔가 알려주기만 하더라고요.");

    // 선택지 등장
    const isCorrect4 = await showChoices(
        4,
        "「쓸모없는 대화」라는 업적이거든요.\n공략도 안 나와 있고, 지금까지 만난 NPC들은 전부 뭔가 알려주기만 하더라고요.",
        3,
        [
            "마을의 이름이라는 정보를 제공하셨습니다.",
            "기상 정보를 제공하셨습니다.",
            "당신의 무능함이 빛을 발하는 순간입니다.",
            "정보의 출처를 제공하셨습니다.",
            "정신적인 도움을 제공하셨습니다."
        ]
    );

    // ====================================
    // 성공 컷신
    // ====================================

    if (isCorrect4) {

        // 잠시 가만히 서 있는 용사
        await new Promise(resolve => setTimeout(resolve, 700));

        await showAchievement(
            "쓸모없는 대화",
            "아무런 도움도 되지 않는 NPC를 만나세요.",
            true
        );

        await heroSpeak("오!!!! 드디어 깼다!!!!");

        await heroSpeak("진짜 아무짝에도 쓸모가 없으시네요! 감사합니다!");

        // 신나게 퇴장
        await moveHero(50, 85, "down", 450);
        await moveHero(50, 110, "down", 600);

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        await new Promise(resolve => setTimeout(resolve, 700));

        await narratorSpeak("축하합니다. 당신은 공식적으로 쓸모없는 NPC입니다.");

        await npcSpeak("(기분이 좀 나쁜데.)");

    } else {

        // ====================================
        // 실패 컷신
        // ====================================

        await heroSpeak("아... 이것도 아니네.");

        await heroSpeak("그럼 다른 업적이라도 깨고 가야겠다!");

        // 침대
        await moveHero(14, 55, "left", 600);

        furnitureImpact("bed");

        await showAchievement(
            "숙박비 절약",
            "남의 집 침대를 사용하세요."
        );

        // 냉장고
        await moveHero(68, 45, "right", 700);

        furnitureImpact("fridge");

        await showAchievement(
            "편식은 나빠요",
            "다른 사람의 냉장고를 조사하세요."
        );

        // 화분
        await moveHero(36, 48, "left", 500);

        furnitureImpact("plant");

        await showAchievement(
            "도자기 감별사",
            "화분을 망가뜨리세요."
        );

        // 식탁과 의자
        await moveHero(74, 65, "right", 600);

        furnitureImpact("table");

        // SFX: 의자 넘어지는 효과음
        playFurnitureSound("chair");

        document.getElementById("chair")
            .classList.add("damaged");

        await showAchievement(
            "인테리어의 혁명",
            "다른 사람의 가구 배치를 바꾸세요."
        );

        // 용사 퇴장
        await heroSpeak("오늘도 알찬 하루였다!");

        await moveHero(50, 85, "left", 500);
        await moveHero(50, 110, "down", 600);

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        // 용사가 나간 후 잠깐 정적
        await new Promise(resolve => setTimeout(resolve, 1000));

        // SFX: 집 밖 이웃집 개난장판 효과음
        playOutsideChaos();

        // 난장판 효과음이 끝날 때까지 대기
        await new Promise(resolve => setTimeout(resolve, 4900));

        await showAchievement(
            "이웃집의 악몽",
            "다른 사람의 집을 엉망으로 만드세요."
        );

        await new Promise(resolve => setTimeout(resolve, 1000));

        // NPC에게도 업적 부여
        await showAchievement(
            "집주인의 수난",
            "아무것도 하지 않고 모든 것을 잃으세요."
        );

        await npcSpeak("(이딴 건 필요 없다고!!!!!!!!)");
    }

await nextDay();
await day5();
}
// ========================================
// 5일차 전용 연출
// ========================================

let inventoryWarningTimer = null;
let inventoryWarning = null;
let lootLayer = null;
// 이미 떨어진 아이템의 위치 기록
let lootPositions = [];
const lootItems = [
    ["🪨", "돌멩이", 99, 3.2],
    ["🌿", "잡초", 87, 2.5],
    ["🦴", "정체불명의 뼈", 32, 3.8],
    ["🗡️", "낡은 검", 12, 5.5],
    ["🍄", "버섯", 54, 2.8],
    ["🧦", "낡은 양말", 2, 3.0],
    ["🪵", "나뭇가지", 98, 4.8],
    ["🥔", "썩은 감자", 43, 2.6]
];

// 인벤토리 부족 경고창
function startInventoryWarning() {

    stopInventoryWarning();

    inventoryWarning = document.createElement("div");
    inventoryWarning.className = "inventoryWarning";

    inventoryWarning.innerHTML = `
        인벤토리 공간이 부족합니다!<br>
        소지품 100/100
    `;

    hero.appendChild(inventoryWarning);

    // TODO SFX: 인벤토리 부족 경고음
    playInventoryWarning();

    inventoryWarningTimer = setInterval(() => {

    inventoryWarning.style.visibility = "visible";

}, 3000);
}

function stopInventoryWarning() {

    clearInterval(inventoryWarningTimer);
    inventoryWarningTimer = null;

    if (inventoryWarning) {
        inventoryWarning.remove();
        inventoryWarning = null;
    }
}

// 잡템 생성 및 투척
function spawnLoot(item, showLabel = false) {

    if (!lootLayer) {
        lootLayer = document.createElement("div");
        lootLayer.className = "lootLayer";
        map.appendChild(lootLayer);
    }

    const drop = document.createElement("div");
    drop.className = "droppedLoot";
    drop.textContent = item[0];

    // 아이템마다 크기를 다르게 설정
    const size = item[3] * 1.35 * (0.8 + Math.random() * 0.4);

    drop.style.fontSize = `${size}vh`;

    if (showLabel) {
        const label = document.createElement("div");
        label.className = "lootLabel";

        label.innerHTML = `${item[1]}<br>×${item[2]}`;

        drop.appendChild(label);
    }

    const heroRect = hero.getBoundingClientRect();
    const layerRect = lootLayer.getBoundingClientRect();

    // 용사의 몸통 아래쪽에서 아이템 생성
    const startX =
        heroRect.left + heroRect.width / 2 - layerRect.left;

    const startY =
        heroRect.top + heroRect.height * 0.75 - layerRect.top;

    drop.style.left = `${startX}px`;
    drop.style.top = `${startY}px`;

    lootLayer.appendChild(drop);

    let targetX;
    let targetY;

    // 착지 가능한 가구 윗면
const surfaces = [
    ["bed", 0.45],
    ["table", 0.18],
    ["fridge", 0.08],
    ["bookshelf", 0.06],
    ["chest", 0.12]
];

// 아이템이 떨어지면 안 되는 대상
const blockedIds = [
    "hero",
    "npc",
    "bed",
    "table",
    "chair",
    "fridge",
    "bookshelf",
    "chest",
    "kitchen",
    "plant",
    "petBowl"
];

function overlapsObject(x, y, allowedId = null) {

    const padding = size * window.innerHeight / 100 * 0.4;

    return blockedIds.some(id => {

        if (id === allowedId) return false;

        const object = document.getElementById(id);

        if (!object) return false;

        const rect = object.getBoundingClientRect();

        return (
            x > rect.left - layerRect.left - padding &&
            x < rect.right - layerRect.left + padding &&
            y > rect.top - layerRect.top - padding &&
            y < rect.bottom - layerRect.top + padding
        );
    });
}

let validPosition = false;

let bestX = 0;
let bestY = 0;
let bestDistance = -1;

// 여러 착지 후보 중 가장 비어 있는 위치 선택
for (let attempt = 0; attempt < 80; attempt++) {

    let allowedId = null;

    if (Math.random() < 0.65) {

        // 바닥 전체에 골고루 분산
        targetX = layerRect.width *
            (0.06 + Math.random() * 0.88);

        targetY = layerRect.height *
            (0.43 + Math.random() * 0.47);

    } else {

        // 가구 윗면 착지
        const selected = surfaces[
            Math.floor(Math.random() * surfaces.length)
        ];

        const furniture =
            document.getElementById(selected[0]);

        if (!furniture) continue;

        const rect = furniture.getBoundingClientRect();

        allowedId = selected[0];

        targetX =
            rect.left - layerRect.left +
            rect.width * (0.18 + Math.random() * 0.64);

        // 식탁은 넓은 윗면 전체를 사용
        if (allowedId === "table") {

            targetY =
                rect.top - layerRect.top +
                rect.height * (0.15 + Math.random() * 0.60);

        } else {

            targetY =
                rect.top - layerRect.top +
                rect.height * selected[1];
        }
    }

    // 사람이나 가구 옆면과 겹치면 제외
    if (overlapsObject(targetX, targetY, allowedId)) {
        continue;
    }

    // 가장 가까운 기존 아이템과의 거리 계산
    let nearestDistance = Infinity;

    for (const position of lootPositions) {

        const distance = Math.hypot(
            targetX - position.x,
            targetY - position.y
        );

        nearestDistance = Math.min(
            nearestDistance,
            distance
        );
    }

    // 가장 여유 공간이 많은 위치 저장
    if (nearestDistance > bestDistance) {

        bestDistance = nearestDistance;
        bestX = targetX;
        bestY = targetY;
        validPosition = true;
    }
}

if (!validPosition) {
    drop.remove();
    return;
}

targetX = bestX;
targetY = bestY;
    // 화면 밖으로 나가지 않도록 제한
    targetX = Math.max(
        20,
        Math.min(layerRect.width - 20, targetX)
    );

    targetY = Math.max(
        20,
        Math.min(layerRect.height - 20, targetY)
    );
lootPositions.push({
    x: targetX,
    y: targetY
});
    const dx = targetX - startX;
    const dy = targetY - startY;

    const rotation = Math.random() * 180 - 90;

    const arcHeight =
        60 + Math.random() * 100;

    const duration =
        550 + Math.random() * 250;

    // 포물선 이동 및 착지 애니메이션
    const frames = [];

    for (let i = 0; i <= 20; i++) {

        const t = i / 20;

        const x = dx * t;

        const y =
            dy * t -
            arcHeight * 4 * t * (1 - t);

        frames.push({
            transform: `
                translate(${x}px, ${y}px)
                translate(-50%, -50%)
                rotate(${rotation * t}deg)
            `,
            offset: t * 0.8
        });
    }

    // 착지 후 살짝 튀어 오르기
    frames.push({
        transform: `
            translate(${dx}px, ${dy - 12}px)
            translate(-50%, -50%)
            rotate(${rotation + 10}deg)
        `,
        offset: 0.9
    });

    frames.push({
        transform: `
            translate(${dx}px, ${dy}px)
            translate(-50%, -50%)
            rotate(${rotation}deg)
        `,
        offset: 1
    });

    drop.animate(frames, {
        duration: duration,
        easing: "linear",
        fill: "forwards"
    });
}

// 잡템 폭포 연출
async function dumpInventory() {

    // 처음 6개는 일정한 간격으로 떨어뜨림
    for (let i = 0; i < 6; i++) {

        // TODO SFX: 아이템 떨어지는 툭 소리
        // SFX: 개별 아이템 떨어지는 소리
        setTimeout(() => {
            playLootPop();
        }, 450);

        spawnLoot(lootItems[i], true);

        await new Promise(resolve =>
            setTimeout(resolve, 550)
        );
    }

    // 폭풍 전의 정적
    await new Promise(resolve =>
        setTimeout(resolve, 350)
    );

    // TODO SFX: 갑자기 쏟아지는 아이템 효과음
    // SFX: 잡템 폭포 연속 투기음

    for (let i = 0; i < 180; i++) {

        const item = lootItems[
            i < 2
                ? i + 6
                : Math.floor(Math.random() * lootItems.length)
        ];

        spawnLoot(item, i < 2);
        // SFX: 잡템 생성에 맞춰 연속 팝 효과음
        if (i % 2 === 0 || i === 179) {
            playLootPop();
        }

        await new Promise(resolve =>
            setTimeout(resolve, 15)
        );
    }

    await new Promise(resolve =>
        setTimeout(resolve, 850)
    );
}

// 잡템 초기화
function clearLoot() {

    if (lootLayer) {
        lootLayer.remove();
        lootLayer = null;
    }

    lootPositions = [];
}
// ========================================
// 5일차 - 인벤토리 부족 유저
// ========================================

async function day5() {

    await npcSpeak("(자—)");

    // TODO SFX: 문이 쾅 열리는 효과음
    playSFX("slam.mp3", 0.8, 0.85);

    map.classList.remove("impactShake");
    void map.offsetWidth;
    map.classList.add("impactShake");

    await new Promise(resolve => setTimeout(resolve, 300));

    setHeroNickname(5);

    hero.style.backgroundImage = 'url("images/hero5_sprite.webp")';
    hero.style.transition = "none";
    hero.style.left = "50%";
    hero.style.top = "110%";
    hero.style.transform = "translate(-50%, -50%)";

    document.getElementById("heroName").style.transform =
        "scaleX(1)";

    hero.classList.remove("hidden");

    startInventoryWarning();

   // 인벤토리 부족으로 무거운 걸음걸이
await heavyWalk();

    await npcSpeak("(저건 또 뭐야.)");

    // 용사와 대화
    await heroSpeak("아, 가방이 꽉 차서 미치겠네.");

    await heroSpeak("그렇다고 버리기엔 나중에 다 쓸 데가 있을 것 같단 말이죠.");

    await heroSpeak("이 동네에 제 물건을 좀 받아줄 만한 사람이 있으려나...");

    stopInventoryWarning();

    // 선택지
    const isCorrect5 = await showChoices(
        5,
        "그렇다고 버리기엔 나중에 다 쓸 데가 있을 것 같단 말이죠.\n이 동네에 제 물건을 좀 받아줄 만한 사람이 있으려나...",
        4,
        [
            "초보자들이 물건을 정리하기 좋은 장소입니다.",
            "물건을 말리기에는 좋은 날씨입니다.",
            "용사는 스스로 해결책을 찾기로 했습니다.",
            "드디어 적절한 시설을 이용하도록 유도하셨군요.",
            "신께서는 추가 인벤토리를 제공하지 않습니다."
        ]
    );

    // ====================================
    // 성공 컷신
    // ====================================

    if (isCorrect5) {

        await heroSpeak("아, 맞다! 잡화점에서 팔면 되잖아?");

        startInventoryWarning();

// 가방이 여전히 무거운 상태로 퇴장
// 가방이 여전히 무거운 상태로 퇴장
const exitSteps = [
    { x: 49.5, y: 84, lean: "heavyLeanLeft" },
    { x: 50.5, y: 97, lean: "heavyLeanRight" },
    { x: 50, y: 110, lean: "heavyLeanLeft" }
];

for (const step of exitSteps) {

    hero.classList.remove(
        "heavyLeanLeft",
        "heavyLeanRight"
    );

    hero.classList.add(step.lean);

    await moveHero(step.x, step.y, "down", 450);

    // TODO SFX: 무거운 발걸음 쿵 효과음
    playHeavyStep();

    map.classList.remove("heavyStepShake");
    void map.offsetWidth;
    map.classList.add("heavyStepShake");

    await new Promise(resolve =>
        setTimeout(resolve, 400)
    );
}

hero.classList.remove(
    "heavyLeanLeft",
    "heavyLeanRight"
);

        stopInventoryWarning();

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        await new Promise(resolve => setTimeout(resolve, 800));

        // SFX: 잡화점 아이템 대량 판매
playLootDumpSound(true);

setTimeout(() => {
    playCoinSound();
}, 450);

setTimeout(() => {
    playLootDumpSound(true);
}, 850);

setTimeout(() => {
    playCoinSound();
}, 1200);

setTimeout(() => {
    playLootDumpSound(true);
}, 1650);

setTimeout(() => {
    playCoinSound();
}, 2000);

// SFX: 마지막 대량 정산
setTimeout(() => {
    playCoinSound();
}, 2300);

await new Promise(resolve => setTimeout(resolve, 3200));

        await narratorSpeak("스타트 마을의 경제가 활성화되었습니다.");

        await npcSpeak("(드디어 정상적인 경제활동을 하는 놈이 왔네.)");

    } else {

        // ====================================
        // 실패 컷신
        // ====================================

        await heroSpeak("에이, 그냥 여기 좀 버려야겠다.");

        await new Promise(resolve => setTimeout(resolve, 400));

        // 용사와 NPC를 잡템보다 앞에 표시
hero.classList.add("aboveLoot");

document.getElementById("npc")
    .classList.add("aboveLoot");

// 잡템 투기 시작
await dumpInventory();

        await heroSpeak("아~ 이제 좀 가볍네.");

        // 정상 이동 속도로 돌아와 퇴장
        await moveHero(50, 85, "down", 450);
        await moveHero(50, 110, "down", 600);

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        await narratorSpeak("용사의 인벤토리 문제가 해결되었습니다.");

        await npcSpeak("(내 문제는?)");

        await narratorSpeak("당신에게는 인벤토리 기능이 없습니다.");

        await npcSpeak("(……)");

        await new Promise(resolve => setTimeout(resolve, 800));

        // SFX: 집 밖 인벤토리 용사 개난장판
playOutsideChaos();

// SFX: 연속 아이템 투기
[0, 650, 1100, 1950, 2200, 3400, 3900].forEach(delay => {
    setTimeout(() => {
        playLootDumpSound(true);
    }, delay);
});

await new Promise(resolve => setTimeout(resolve, 4900));

        await narratorSpeak("스타트 마을이 대형 창고로 전직했습니다.");
    }

    stopInventoryWarning();

// 다음 날 화면 전환 시작
const dayTransition = nextDay();

// 화면이 완전히 어두워질 때까지 대기
await new Promise(resolve =>
    setTimeout(resolve, 850)
);

// 암전 중 잡동사니 삭제
clearLoot();

// 캐릭터 표시 순서 초기화
hero.classList.remove("aboveLoot");

document.getElementById("npc")
    .classList.remove("aboveLoot");

// 화면 전환이 끝날 때까지 대기
await dayTransition;

await day6();
}
// 5일차 용사의 무거운 걸음걸이
// 5일차 용사의 무거운 걸음걸이
async function heavyWalk() {

    const steps = [
    { x: 49.5, y: 97, lean: "heavyLeanLeft" },
    { x: 50.5, y: 84, lean: "heavyLeanRight" },
    { x: 50, y: 71, lean: "heavyLeanLeft" }
];

    for (const step of steps) {

        hero.classList.remove(
            "heavyLeanLeft",
            "heavyLeanRight"
        );

        hero.classList.add(step.lean);

        // 무겁게 한 걸음 이동
        await moveHero(step.x, step.y, "up", 450);

        // TODO SFX: 무거운 발걸음 쿵 효과음
        playHeavyStep();

        map.classList.remove("heavyStepShake");
        void map.offsetWidth;
        map.classList.add("heavyStepShake");

        // 다음 걸음을 내딛기 전 잠시 멈춤
        await new Promise(resolve =>
            setTimeout(resolve, 400)
        );
    }

    // 대화 시작 전 자세 바로잡기
    hero.classList.remove(
        "heavyLeanLeft",
        "heavyLeanRight"
    );
}
// ====================================
// 6일차 스피드런 타이머
// ====================================

let speedrunTimer = null;
let speedrunInterval = null;
let speedrunStartTime = 0;

function startSpeedrunTimer() {

    stopSpeedrunTimer();

    speedrunTimer = document.createElement("div");
    speedrunTimer.id = "speedrunTimer";

    speedrunTimer.innerHTML = `
        <div class="speedrunTitle">
            마왕 토벌 ANY%
        </div>

        <div id="speedrunClock">
            00:01:24.38
        </div>

        <div class="speedrunSplit">
            <span>왕궁</span>
            <span class="speedrunGreen">-00:03.21</span>
        </div>

        <div class="speedrunSplit speedrunActive"
             id="speedrunVillage">
            <span>스타트 마을</span>
            <span id="speedrunVillageTime">진행 중</span>
        </div>

        <div class="speedrunSplit">
            <span>마왕성</span>
            <span>--:--:--</span>
        </div>

        <div id="speedrunRecord"></div>
    `;

    gameScreen.appendChild(speedrunTimer);

    speedrunStartTime = performance.now() - 84380;

    speedrunInterval = setInterval(() => {

        const elapsed = performance.now() - speedrunStartTime;

        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor(elapsed / 60000) % 60;
        const seconds = Math.floor(elapsed / 1000) % 60;
        const milliseconds = Math.floor(elapsed / 10) % 100;

        const pad = number =>
            String(number).padStart(2, "0");

        document.getElementById("speedrunClock").textContent =
            `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds)}`;

    }, 30);
}

function completeSpeedrunSplit() {

    clearInterval(speedrunInterval);
    speedrunInterval = null;

    document.getElementById("speedrunVillage")
        .classList.remove("speedrunActive");

    document.getElementById("speedrunVillageTime")
        .textContent = "-00:08.42";

    document.getElementById("speedrunVillageTime")
        .classList.add("speedrunGreen");

    document.getElementById("speedrunClock")
        .classList.add("speedrunGreen");

    document.getElementById("speedrunRecord").innerHTML =
        "스타트 마을 구간 완료!<br>개인 최고 기록 갱신!";

    // SFX: 스피드런 개인 최고 기록 갱신 효과음
playRecordSound();
}

function stopSpeedrunTimer() {

    clearInterval(speedrunInterval);
    speedrunInterval = null;

    if (speedrunTimer) {
        speedrunTimer.remove();
        speedrunTimer = null;
    }
}
// ====================================
// 6일차 전용 선택지 화면
// ====================================

async function showSpeedrunChoices() {

    const choiceScreen =
        document.getElementById("choiceScreen");

    const choiceImage =
        document.getElementById("choiceHeroImage");

    const choiceButtons =
        document.getElementById("choiceButtons");

    document.getElementById("choiceHeroName")
        .textContent = heroNicknames[5];

    // TODO IMAGE: 스피드러너 출발 준비 자세
    choiceImage.src = "images/hero6.webp";

    // 대사를 한꺼번에 표시
    document.getElementById("choiceQuestion")
        .textContent =
        "안녕하세요혹시저에게주실퀘스트가있나요아됐습니다.";

    choiceButtons.innerHTML = "";
    choiceButtons.style.visibility = "hidden";

    hero.classList.add("hidden");
    dialogueBox.classList.add("hidden");

    choiceScreen.classList.add("speedrunChoice");
    choiceScreen.classList.remove("hidden");

    // 스피드러너 전용 초고속 대사 출력음
playHeroVoice(
    6,
    "안녕하세요혹시저에게주실퀘스트가있나요아됐습니다."
);

await npcSpeak("(뭐?)");

stopHeroVoice();

    // 기존 선택지 5개 등장
    choiceButtons.style.visibility = "visible";

    await new Promise(resolve => {

        npcAnswers.forEach(answer => {

            const button = document.createElement("button");

            button.className = "choiceButton";
            button.textContent = answer;

            button.addEventListener("click", event => {

                event.stopPropagation();

                // 어떤 선택지를 골라도 결과는 동일
                // 점수는 증가하지 않음

                choiceButtons.querySelectorAll("button")
                    .forEach(item => item.disabled = true);

                resolve();

            }, { once: true });

            choiceButtons.appendChild(button);
        });
    });

    // 용사가 대사를 스킵하고 출발
    choiceImage.classList.add("speedrunExit");

    // TODO SFX: 대화 스킵 및 빠른 출발 효과음

    await new Promise(resolve => setTimeout(resolve, 150));

    choiceImage.classList.remove("speedrunExit");

    choiceButtons.style.visibility = "hidden";

    await narratorSpeak("당신은 해당 대사를 선택하셨습니다.");

    await narratorSpeak("용사는 해당 대사를 스킵했습니다.");

    await npcSpeak("(그럼 선택은 왜 시킨 건데?)");

    await narratorSpeak("그러게요.");

    // 탑뷰로 복귀
    choiceScreen.classList.add("hidden");
    choiceScreen.classList.remove("speedrunChoice");

    choiceButtons.style.visibility = "visible";

    hero.classList.remove("hidden");
}
// ====================================
// 스피드러너 초고속 이동
// ====================================

function createSpeedrunTrail() {

    const trail = document.createElement("div");

    trail.className = "speedrunTrail";

    const rect = hero.getBoundingClientRect();
    const mapRect = map.getBoundingClientRect();

    trail.style.left =
        `${rect.left - mapRect.left}px`;

    trail.style.top =
        `${rect.top - mapRect.top}px`;

    trail.style.width = `${rect.width}px`;
    trail.style.height = `${rect.height}px`;

    trail.style.backgroundImage =
        hero.style.backgroundImage;

    trail.style.backgroundSize =
        hero.style.backgroundSize;

    trail.style.backgroundPosition =
        hero.style.backgroundPosition;

    trail.style.backgroundRepeat = "no-repeat";

    if (hero.style.transform.includes("scaleX(-1)")) {
        trail.style.scale = "-1 1";
    }

    map.appendChild(trail);

    setTimeout(() => trail.remove(), 220);
}

async function speedrunDash(x, y, direction, duration = 90) {

    // SFX: 고속 이동 슈욱 효과음
    playDashSound();

    createSpeedrunTrail();

    const trailInterval = setInterval(() => {
        createSpeedrunTrail();
    }, 35);

    try {

        await moveHero(x, y, direction, duration);

    } finally {

        clearInterval(trailInterval);
    }
}

function speedrunPickup(text, x, y) {

    const pickup = document.createElement("div");

    pickup.className = "speedrunPickup";
    pickup.textContent = text;

    pickup.style.left = `${x}%`;
    pickup.style.top = `${y}%`;

    map.appendChild(pickup);

    // SFX: 초고속 아이템 획득 효과음
playSpeedrunPickupSound();

    setTimeout(() => pickup.remove(), 600);
}
// ====================================
// 6일차 — 스피드러너
// ====================================

async function day6() {

    hero.classList.add("hidden");

// 5일차 실패 시에만 아이템 정리 관련 대사 출력
if (!successfulHeroes.includes(5)) {

    await npcSpeak("(어? 누가 잡동사니를 치웠지?)");

    await narratorSpeak(
        "최적화를 위해 바닥에 떨어진 아이템이 삭제되었습니다."
    );

    await npcSpeak("(진작 좀 하지.)");
}

    await npcSpeak("(그럼 이제 좀 쉬어볼—)");

    // BGM: 스피드러너 등장과 동시에 음악 가속
    setBGMRate(1.5);

    // TODO SFX: 문이 엄청난 속도로 열리는 쾅 효과음
    playSFX("slam.mp3", 0.75, 1.5);

    setHeroNickname(6);

    // TODO IMAGE: 스피드러너 이동 스프라이트
    hero.style.backgroundImage =
        'url("images/hero6_sprite.webp")';

    hero.style.transition = "none";
    hero.style.left = "50%";
    hero.style.top = "110%";

    hero.style.transform =
        "translate(-50%, -100%)";

    hero.style.backgroundSize = "512% 270%";
    hero.style.backgroundPosition = "50% 100%";

    document.getElementById("heroName")
        .style.scale = "1 1";

    hero.classList.remove("hidden");

    startSpeedrunTimer();

    // 문에서 NPC 앞으로 순식간에 이동
    // TODO FIX: 모바일 스피드러너 등장 보정
    await new Promise(resolve => {
        requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
        });
    });

    await speedrunDash(
        48, 65, "up",
        window.matchMedia("(pointer: coarse)").matches
            ? 220 : 110
    );

    map.classList.remove("heavyStepShake");
    void map.offsetWidth;
    map.classList.add("heavyStepShake");

    // 6일차 전용 대화 및 선택지
    await showSpeedrunChoices();

    // ====================================
    // 강제 실패 컷신
    // ====================================

    // 상자로 초고속 이동
    await speedrunDash(23, 87, "left", 100);

    openChest();

    // TODO SFX: 상자 개봉 및 동전 획득 효과음

    speedrunPickup("GOLD +100", 23, 75);

    // 화분으로 초고속 이동
    await speedrunDash(36, 53, "up", 90);

    furnitureImpact("plant");

    // TODO SFX: 화분 파손 효과음

    speedrunPickup("ITEM +1", 36, 45);

    // 책장 조사
await speedrunDash(27, 53, "left", 80);

// SFX: 책장 파손 효과음 (furnitureImpact 내부에서 재생)
furnitureImpact("bookshelf");

speedrunPickup("ITEM +1", 27, 45);

    // 냉장고 조사
    await speedrunDash(68, 45, "right", 100);

    furnitureImpact("fridge");

    // TODO SFX: 냉장고 뒤지는 효과음

    speedrunPickup("ITEM +1", 68, 37);

    // 식탁 조사
    await speedrunDash(74, 65, "down", 90);

    furnitureImpact("table");

    // TODO SFX: 식탁이 넘어지는 효과음

    // 개밥그릇 조사
    await speedrunDash(88, 90, "right", 90);

    furnitureImpact("petBowl");

    // TODO SFX: 개밥그릇이 날아가는 효과음

    speedrunPickup("ITEM +1", 88, 80);

    // NPC 앞으로 복귀
    await speedrunDash(48, 65, "left", 100);

    // 클릭을 기다리지 않고 대사 자동 출력
    dialogueBox.classList.remove("hidden");

    speakerName.textContent = "용사";

    dialogueText.textContent =
    "오이번루트괜찮은데ㅋㅋ";

// 스피드러너 전용 대사 출력음
playHeroVoice(6, "오이번루트괜찮은데ㅋㅋ");

await new Promise(resolve => setTimeout(resolve, 700));

stopHeroVoice();

dialogueBox.classList.add("hidden");

    // 순식간에 집 밖으로 퇴장
    await speedrunDash(50, 110, "down", 100);

    hero.classList.add("hidden");

    // TODO SFX: 문이 빠르게 닫히는 효과음
    playSFX("slam.mp3", 0.5, 1.6);

    await new Promise(resolve => setTimeout(resolve, 200));

    // TODO SFX: 집 밖에서 들리는
    // 쨍쨍쨍쨍쿵쿵쿵우당탕탕!!!!!!!! 효과음
playOutsideChaos(2.5);

    map.classList.remove("impactShake");
    void map.offsetWidth;
    map.classList.add("impactShake");

    await new Promise(resolve => setTimeout(resolve, 500));

    map.classList.remove("impactShake");
    void map.offsetWidth;
    map.classList.add("impactShake");

    await new Promise(resolve => setTimeout(resolve, 500));

    completeSpeedrunSplit();

    await new Promise(resolve => setTimeout(resolve, 1000));

    await narratorSpeak(
        "스타트 마을의 재산 피해 최단 기록이 갱신되었습니다."
    );

    await npcSpeak("(축하한다 이 자식아.)");

    stopSpeedrunTimer();

    await nextDay();

    // BGM: 정상 재생 속도로 복구
    setBGMRate(1);

    await day7();
}
// 7일차 인사 반복 모션
async function repeatGreeting() {

    const bubble = document.getElementById("heroBubble");

    bubble.textContent = "안녕하세요!";
    bubble.style.scale = "1 1";
    bubble.classList.remove("hidden");

    // SFX: 7일차 용사 반복 인사 목소리
    playHeroVoice(7, "안녕하세요!");

    // TODO SFX: 인사할 때마다 뾰잉 효과음

    hero.classList.remove("repeatGreetingJump");
    void hero.offsetWidth;
    hero.classList.add("repeatGreetingJump");

    await new Promise(resolve => setTimeout(resolve, 450));

    stopHeroVoice();

    hero.classList.remove("repeatGreetingJump");
    bubble.classList.add("hidden");

    await new Promise(resolve => setTimeout(resolve, 150));
}

// 7일차 실패 시 시간 경과 연출
async function repeatGreetingAllDay() {

    dialogueBox.classList.add("hidden");

    // TODO BGM: 기존 배경음악 중단

    // 실내 조명
    const lighting = document.createElement("div");
    lighting.id = "day7Lighting";

    gameScreen.appendChild(lighting);


    // 창밖 하늘
    const sky = document.createElement("div");
    sky.id = "day7Sky";

    // 밤하늘
    const nightSky = document.createElement("div");
    nightSky.id = "day7NightSky";

    // 달
    const moon = document.createElement("div");
    moon.id = "day7Moon";

    nightSky.appendChild(moon);


    // 별 위치
    const stars = [
        [12, 12],
        [30, 25],
        [65, 15],
        [90, 30],
        [15, 70],
        [34, 85],
        [72, 65],
        [92, 90]
    ];

    stars.forEach(([x, y]) => {

        const star = document.createElement("div");

        star.className = "day7Star";
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;

        nightSky.appendChild(star);
    });

    sky.appendChild(nightSky);
    map.appendChild(sky);

    void lighting.offsetWidth;
    void sky.offsetWidth;


    // 오전 → 오후
    lighting.style.backdropFilter =
        "brightness(0.95) saturate(0.95)";

    for (let i = 0; i < 15; i++) {

    // 오후 → 노을
    if (i === 5) {

        sky.style.opacity = "1";

        lighting.classList.add("sunset");

        // BGM: 노을이 되면서 음악 감속
        setBGMRate(0.85);
    }

    // 노을 → 밤
    if (i === 10) {

        nightSky.style.opacity = "1";
        moon.style.opacity = "1";

        lighting.classList.remove("sunset");
        lighting.classList.add("night");
        // BGM: 밤이 되면서 음악 추가 감속
        setBGMRate(0.65);
    }

    await repeatGreeting();
}


    return lighting;
}
async function day7() {

    hero.classList.add("hidden");
// 이전 용사의 무거운 걸음 모션 초기화
hero.classList.remove(
    "heavyLeanLeft",
    "heavyLeanRight"
);
    await npcSpeak("(휴식.)");

    // TODO SFX: 문이 쾅 열리는 효과음
    playSFX("slam.mp3", 0.65);

    setHeroNickname(7);

    // TODO IMAGE: 7일차 용사 스프라이트
    hero.style.backgroundImage =
        'url("images/hero7_sprite.webp")';

    hero.style.transition = "none";
    hero.style.left = "50%";
    hero.style.top = "110%";

    hero.style.transform =
        "translate(-50%, -100%)";

    hero.style.backgroundSize = "512% 270%";
    hero.style.backgroundPosition = "50% 100%";

    document.getElementById("heroName")
        .style.scale = "1 1";

    hero.classList.remove("hidden");

    await moveHero(50, 80, "up", 800);
    await moveHero(48, 65, "up", 500);


    // 등장 직후 네 번 인사
    for (let i = 0; i < 4; i++) {
        await repeatGreeting();
    }

    await npcSpeak("(뭐야 고장 났어?)");

    await narratorSpeak(
        "동일한 NPC에게 반복적으로 상호작용하고 있습니다."
    );

    await npcSpeak("(나도 알아.)");

await heroSpeak("어제 숏츠에서 봤는데요.");

await heroSpeak("어떤 NPC한테 50번 말을 걸었더니 전설의 무기를 줬대요.");

await heroSpeak("근데 영상에서 어느 마을인지는 안 알려주더라고요.");

await heroSpeak("여기도 뭔가 있을지도 몰라. 히히.");

// 1인칭 대화 화면
const isCorrect = await showChoices(
    7,

    "어떤 NPC한테 50번 말을 걸었더니 전설의 무기를 줬대요.\n" +
    "여기도 뭔가 있을지도 몰라. 히히.",

    4,

        [
            "히든 콘텐츠가 존재하기에 적절한 장소입니다.",

            "용사는 새로운 대사를 발견했습니다.",

            "용사는 아직 친밀도가 부족하다고 판단했습니다.",

            "영상 속 NPC가 다른 사람일 가능성을 제시하셨습니다.",

            "용사는 특별한 축복을 받았다고 생각합니다."
        ]
    );


    // 성공 컷신
    if (isCorrect) {

        await heroSpeak(
            "아! 영상 댓글에 마왕성 앞에 있는 NPC라는 말도 있었는데."
        );

        await heroSpeak("거기부터 가봐야겠다!");

        await moveHero(50, 85, "down", 500);
        await moveHero(50, 110, "down", 700);

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        await narratorSpeak(
            "출처가 불분명한 인터넷 정보가 당신을 구했습니다."
        );

        await npcSpeak("(숏츠야 고맙다.)");

        await nextDay();

    } else {

        // 실패 컷신
        const lighting = await repeatGreetingAllDay();

        await heroSpeak("아~ 낚시 영상이었네.");

        await moveHero(50, 85, "down", 500);
        await moveHero(50, 110, "down", 700);

        hero.classList.add("hidden");

        // TODO SFX: 문 닫히는 효과음
        playSFX("slam.mp3", 0.55, 1.15);

        // 2초간 정적
        await new Promise(resolve =>
            setTimeout(resolve, 2000)
        );

        await npcSpeak("(……)");

        await narratorSpeak("하루가 종료되었습니다.");

        await npcSpeak(
            "(쉬는 게 이렇게 어려운 일이었나.)"
        );

        // 암전이 완료된 후 밤 필터 제거
        const dayTransition = nextDay();

        await new Promise(resolve =>
            setTimeout(resolve, 850)
        );

        lighting.remove();

        document.getElementById("day7Sky")?.remove();

        await dayTransition;

        // TODO BGM: 다음 날 배경음악 재생
    }

    await day8();
}
// 8일차 고인물 프로필 생성
function createVeteranProfile() {

    const profile = document.createElement("div");

    profile.id = "veteranProfile";

    profile.innerHTML = `
        <div class="veteranLevel">Lv. 999</div>

        <div class="veteranStat">
            누적 플레이 시간
            <div class="veteranStatValue">
                4,872시간
            </div>
        </div>

        <div class="veteranStat">
            도전과제 달성률
            <div class="veteranStatValue">
                100%
            </div>
        </div>

        <div class="veteranStat">
            마왕 토벌 횟수
            <div class="veteranStatValue">
                328회
            </div>
        </div>
    `;

    document.getElementById("choiceScreen")
        .appendChild(profile);

    return profile;
}


// 가구의 위치와 각도를 순간적으로 변경
async function glitchObject(id, states, delay = 100) {

    const object = document.getElementById(id);

    object.classList.add("veteranGlitch");

    for (const state of states) {

        if (state.x !== undefined) {
            object.style.left = state.x + "%";
        }

        if (state.y !== undefined) {
            object.style.top = state.y + "%";
        }

        if (state.angle !== undefined) {

            object.style.transform =
                `translate(-50%, -100%)
                 rotate(${state.angle}deg)`;
        }

        // TODO SFX: 짧게 끊기는 버그 효과음

        await new Promise(resolve =>
            setTimeout(resolve, delay)
        );
    }
}

// 8일차 가구 물리 엔진 오류 연출
async function glitchLaunch(id, x, y, angle, shakeTime = 700) {
    
    const object = document.getElementById(id);

    object.classList.add("veteranGlitch");

    // 제자리에서 미친 듯이 진동
    object.classList.add("veteranGlitchShake");

    // SFX: 덜덜덜거리는 물리 오류 효과음
playGlitchShakeSound(shakeTime);

    await new Promise(resolve =>
        setTimeout(resolve, shakeTime)
    );

    object.classList.remove("veteranGlitchShake");


    // 갑자기 이상한 위치로 순간이동
    // SFX: 고인물 버그 발생 오류음
    playSFX("error.mp3", 0.5);

    object.style.left = x + "%";
    object.style.top = y + "%";

    object.style.transform =
        `translate(-50%, -100%) rotate(${angle}deg)`;

    // TODO SFX: 빡!!! 가구 충돌 효과음

    map.classList.remove("impactShake");
    void map.offsetWidth;
    map.classList.add("impactShake");


    // 벽에 박힌 상태에서도 계속 진동
    object.classList.add("veteranGlitchShake");

    await new Promise(resolve =>
        setTimeout(resolve, 350)
    );

    object.classList.remove("veteranGlitchShake");
}
// 고인물 버그 재현 컷신
async function veteranBugScene() {

    // 식탁 사이에서 충돌 판정 악용
    await moveHero(65, 85, "right", 150);
    await moveHero(80, 85, "right", 80);
    await moveHero(65, 85, "left", 80);
    await moveHero(80, 85, "right", 80);
    await moveHero(65, 85, "left", 80);


    // 식탁이 진동하다가 천장에 박힘
    // BGM: 첫 번째 가구 버그 발생
    glitchBGM(900);
    await glitchLaunch("table", 74, 18, 12, 900);


    await heroSpeak("와ㅋㅋㅋ 이것도 되네.");


    // 침대 사이에서 와리가리
    await moveHero(25, 65, "left", 200);
    await moveHero(12, 65, "left", 80);
    await moveHero(25, 65, "right", 80);
    await moveHero(12, 65, "left", 80);


    // 침대가 진동하다가 벽에 처박힘
    await glitchLaunch("bed", 3, 48, 110, 650);


    // 화분 근처로 이동
    await moveHero(36, 48, "right", 180);

    // 화분이 갑자기 반대편으로 날아감
    await glitchLaunch("plant", 96, 30, 230, 450);


    // 의자 사이에서 와리가리
    await moveHero(80, 65, "right", 250);
    await moveHero(70, 65, "left", 70);
    await moveHero(85, 65, "right", 70);


    // 의자가 왼쪽 아래 벽에 박힘
await glitchLaunch("chair", 26, 103, -115, 800);


    // 이미 고장 난 가구들이 동시에 진동
    const brokenObjects = [
        "table",
        "bed",
        "plant",
        "chair"
    ];

    brokenObjects.forEach(id => {
        document.getElementById(id)
            .classList.add("veteranGlitchShake");
    });

    // SFX: 여러 가구가 동시에 덜덜거리는 소리
playGlitchShakeSound(1000);
// BGM: 전체 가구 버그 발생
glitchBGM(1000);

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    brokenObjects.forEach(id => {
        document.getElementById(id)
            .classList.remove("veteranGlitchShake");
    });


    // NPC까지 물리 엔진 오류 발생
    const npc = document.getElementById("npc");

    npc.classList.add("veteranGlitch");
    npc.classList.add("veteranGlitchShake");

    // SFX: NPC 오류 발생
playGlitchShakeSound(500);
// BGM: NPC 버그 발생
glitchBGM(500);

    await new Promise(resolve =>
        setTimeout(resolve, 500)
    );

    npc.classList.remove("veteranGlitchShake");

npc.style.scale = "1 1";
npc.style.transform =
    "translate(-50%, -100%) rotate(180deg)";
npc.style.animation = "none";

// NPC가 뒤집히는 순간 화면까지 고장남
document.getElementById("gameScreen")
    .classList.add("veteranScreenTilt");

// SFX: 화면 오류음 5연타
for (let i = 0; i < 5; i++) {
    setTimeout(() => {
        playSFX("error.mp3", 0.25);
    }, i * 180);
}

    // NPC 이름표는 정상 방향 유지
    const npcName = npc.querySelector(".npcName");

    if (npcName) {
        npcName.style.animation = "none";

        npcName.style.transform =
            "translate(-50%, -100%) rotate(180deg)";
    }

    // SFX: NPC 뒤집힘 오류 효과음
playSFX("error.mp3", 0.5);

    await npcSpeak("(?????????)");

    await heroSpeak("아 재밌었다ㅋㅋ");
}


// 버그로 변경된 가구와 NPC 초기화
function resetVeteranGlitches() {
document.getElementById("gameScreen")
    .classList.remove("veteranScreenTilt");
    ["table", "bed", "chair", "plant", "npc"]
        .forEach(id => {

            const object = document.getElementById(id);

            object.style.removeProperty("left");
            object.style.removeProperty("top");
            object.style.removeProperty("transform");

            object.classList.remove("veteranGlitch");
            object.classList.remove("veteranGlitchShake");
        });

    const npcName = document.querySelector("#npc .npcName");

    if (npcName) {
        npcName.style.removeProperty("animation");
        npcName.style.removeProperty("transform");
    }
}
async function day8() {
    // BGM: 정상 재생 속도로 복구
    setBGMRate(1);

    hero.classList.add("hidden");

    await npcSpeak("(……)");

    // 아무 일도 일어나지 않는 평화로운 시간
    await new Promise(resolve =>
        setTimeout(resolve, 2000)
    );


    setHeroNickname(8);

    // TODO IMAGE: 고인물 스프라이트
    hero.style.backgroundImage =
        'url("images/hero8_sprite_aligned.webp")'

    hero.style.transition = "none";

    // 현관이 아닌 왼쪽 벽 바깥에서 시작
    hero.style.left = "-10%";
    hero.style.top = "73%";

    hero.style.transform =
        "translate(-50%, -100%)";

    hero.style.backgroundSize = "512% 330%";
    hero.style.backgroundPosition = "50% 46.5%";

    document.getElementById("heroName")
        .style.scale = "1 1";


    // 고인물 전용 무지개 닉네임
    document.getElementById("heroName")
        .classList.add("veteranName");

    document.getElementById("choiceHeroName")
        .classList.add("veteranName");


    hero.classList.remove("hidden");

    // 벽을 아무렇지도 않게 통과

    // SFX: 벽 통과 버그 효과음
    playTeleportSound();

    await moveHero(30, 73, "right", 1000);

    await heroSpeak("아, 여기 아직도 안 막혔네ㅋㅋ");

    await narratorSpeak("여기가 당신의 집입니다.");

    await npcSpeak("(알아.)");


    await moveHero(48, 73, "right", 500);
    await moveHero(48, 65, "up", 350);


    await heroSpeak(
        "아~ 오랜만에 뉴비 마을 오니까 추억 돋네."
    );

    await heroSpeak(
        "여기 NPC 대사도 전부 외웠는데ㅋㅋ"
    );

    await heroSpeak(
        "근데 이 게임 아직도 업데이트하나?"
    );

    await heroSpeak("뭐 달라진 거 없어요?");


    // 고인물 전용 프로필
    const profile = createVeteranProfile();
    // SFX: 고인물 프로필 등장 효과음
playProfileSound();


    // 선택지 화면
    const isCorrect = await showChoices(
        8,

        "근데 이 게임 아직도 업데이트하나?\n" +
        "뭐 달라진 거 없어요?",

        5,

        [
            "4,872시간 동안 변하지 않은 사실입니다.",

            "날씨 시스템은 출시 이후 변경된 적이 없습니다.",

            "변함없는 모습을 보여주셨습니다.",

            "용사에게 추억 여행을 권장하셨습니다.",

            "평범한 대사입니다. 분명히 그렇습니다."
        ]
    );

    profile.remove();


    // 성공 컷신
    if (isCorrect) {

        await heroSpeak("어?");

        await heroSpeak(
            "원래 이 대사 끝에 느낌표 있지 않았나?"
        );

        await heroSpeak("마침표로 바뀌었네?");

        await heroSpeak("잠만ㅋㅋㅋ 패치했나 본데?");

        await heroSpeak(
            "마왕 패턴도 바뀌었으려나? 확인하러 가야겠다."
        );

    } else {

        // 실패 컷신
        await heroSpeak("역시 바뀐 게 없네ㅋㅋ");

        await heroSpeak(
            "그럼 옛날 버그들도 그대로 있으려나?"
        );

        await veteranBugScene();
    }


    // 성공과 실패 모두 벽을 통과해서 퇴장
    await moveHero(48, 73, "down", 300);

    // FIX: 이전 이동 종료 위치 확정
    hero.style.transition = "none";
    hero.style.left = "48%";
    hero.style.top = "73%";
    void hero.offsetWidth;

    // SFX: 벽 통과 버그 효과음
    playTeleportSound();

    await moveHero(-10, 73, "left", 1000);

    hero.classList.add("hidden");


    if (isCorrect) {

        await narratorSpeak(
            "문장부호 하나로 용사를 내보내는 데 성공하셨습니다."
        );

        await npcSpeak("(뭔 말도 안 되는 소리야.)");

        await narratorSpeak("저도 동의합니다.");

    } else {

        await narratorSpeak(
            "다수의 버그가 재현되었습니다."
        );

        await npcSpeak("(고쳐.)");

        await narratorSpeak("개발 예정 사항입니다.");

        await npcSpeak("(고치라고!!!!!!!!)");
    }


    // 고인물 전용 닉네임 초기화
    document.getElementById("heroName")
        .classList.remove("veteranName");

    document.getElementById("choiceHeroName")
        .classList.remove("veteranName");


    // 암전된 상태에서 가구 초기화
const dayTransition = nextDay(true);

    await new Promise(resolve =>
        setTimeout(resolve, 850)
    );

    resetVeteranGlitches();

    await dayTransition;


    // 마왕성 최종 엔딩 컷신 시작
await startDemonCastle();
}
// ========================================
// 마왕 전용 대화
// ========================================

async function demonSpeak(text) {

    dialogueBox.classList.add("demonDialogue");
    dialogueBox.classList.remove("hidden");

    speakerName.textContent = "♛ 마왕";
    dialogueText.textContent = text;

    // SFX: 마왕 전용 대사 목소리
    playCharacterVoice("demon", text);

    // TODO FIX: 언더테일 방식 텍스트 출력 효과

    await new Promise(resolve => {
        gameScreen.addEventListener("click", resolve, {
            once: true
        });
    });

    stopHeroVoice();

    dialogueBox.classList.add("hidden");
    dialogueBox.classList.remove("demonDialogue");
}


// ========================================
// 성공한 용사 실루엣 생성
// ========================================

function createCastleHeroes() {

    document.getElementById("castleHeroLine")?.remove();

    const line = document.createElement("div");
    line.id = "castleHeroLine";

    const arrivedHeroes = [...successfulHeroes]
        .sort((a, b) => a - b);

    arrivedHeroes.forEach((number, index) => {

        const silhouette = document.createElement("div");

        silhouette.className = "castleHero";

        silhouette.style.backgroundImage =
            `url("images/hero${number}_sprite.webp")`;

        // 5일차 용사 뒷모습 잘림 보정
        if (number === 5) {
            silhouette.style.backgroundSize =
                "512% 255%";
        }

        silhouette.style.animationDelay =
            `${index * 0.18}s`;

        line.appendChild(silhouette);
    });

    map.appendChild(line);
}


// ========================================
// 마왕성 최종 컷신
// ========================================

async function startDemonCastle() {

    dialogueBox.classList.add("hidden");

    // 화면 암전
    fadeOverlay.style.transition = "opacity 0.8s";
    fadeOverlay.style.opacity = "1";

    await new Promise(resolve =>
        setTimeout(resolve, 850)
    );

    // 기존 집과 캐릭터 숨기기
    document.getElementById("homeObjects")
        .classList.add("hidden");

    document.getElementById("kingBubble")
        .classList.add("hidden");

    hero.classList.add("hidden");

    // 8일차 화면 오류 초기화
    resetVeteranGlitches();

    // 마왕성 배경
    map.style.backgroundImage =
        'url("images/bg_castle.webp")';
// BGM: 마왕성
playBGM("castle", 0.2);

    // TODO BGM: 웅장하고 긴장감 있는 마왕성 음악

    createCastleHeroes();

    fadeOverlay.style.opacity = "0";

    await new Promise(resolve =>
        setTimeout(resolve, 2000)
    );

    await narratorSpeak(
        "당신의 8일간의 노고가 결실을 맺는 순간입니다."
    );

    await narratorSpeak(
        `마왕성에 도착한 용사는 총 ${score}명입니다.`
    );


    // ====================================
    // 해피엔딩 분기
    // ====================================

    if (score >= 6) {

        await demonSpeak(
            "아니, 뭔 용사가 이렇게 많아?"
        );

        await narratorSpeak(
            "마왕이 예상하지 못한 규모의 인원이 도착했습니다."
        );

        await demonSpeak(
            "잠깐만. 한 명씩 와야지."
        );

        await happyEnding();


    // ====================================
    // 0명 특수 분기
    // ====================================

    } else if (score === 0) {

        await demonSilence();

        await demonSpeak(
            "(이것들이 날 놀리는 건가.)"
        );

        await narratorSpeak(
            "마왕이 약속 장소에 홀로 도착했습니다."
        );

        await demonSpeak("내가 직접 간다.");

        await narratorSpeak(
            "마왕이 스타트 마을로 출발했습니다."
        );

        await badEnding(true);


    // ====================================
    // 극배드엔딩 분기
    // ====================================

    } else {

        await demonSpeak("이게 다야?");

        await narratorSpeak(
            "마왕 토벌에 필요한 최소 인원을 충족하지 못했습니다."
        );

        await demonSpeak("나머지는 어디 갔는데?");

        await narratorSpeak(
            "스타트 마을에서 각자의 여가 생활을 즐기고 있습니다."
        );

        await demonSpeak("……");

        await badEnding(false);
    }
}
// 마왕의 어색한 정적 연출
async function demonSilence() {

    dialogueBox.classList.add("demonDialogue");
    dialogueBox.classList.remove("hidden");

    speakerName.textContent = "♛ 마왕";
    dialogueText.textContent = "";

    const indicator =
        document.getElementById("nextIndicator");

    indicator.style.visibility = "hidden";

    // 점이 하나씩 천천히 등장
    for (let i = 1; i <= 6; i++) {

        dialogueText.textContent = ".".repeat(i);

        await new Promise(resolve =>
            setTimeout(resolve, 400)
        );
    }

    indicator.style.visibility = "visible";

    await new Promise(resolve => {
        gameScreen.addEventListener("click", resolve, {
            once: true
        });
    });

    dialogueBox.classList.add("hidden");
    dialogueBox.classList.remove("demonDialogue");
}
// 마왕 토벌 결과 및 집 복귀
async function returnHomeForEnding(message = "") {
const nextDayText =
    document.getElementById("nextDayText");

    dialogueBox.classList.add("hidden");

    fadeOverlay.style.opacity = "1";

    await new Promise(resolve =>
        setTimeout(resolve, 850)
    );

    if (message) {

        // 날짜 경고 연출 초기화
        nextDayText.classList.remove("dangerDay", "finalDay");

        nextDayText.textContent = message;
        nextDayText.style.opacity = "1";

        // SFX: 마왕 토벌 결과 효과음
        playResultSound(score >= 6);

        await new Promise(resolve =>
            setTimeout(resolve, 2200)
        );

        nextDayText.style.opacity = "0";

        await new Promise(resolve =>
            setTimeout(resolve, 650)
        );
    }

    document.getElementById("castleHeroLine")?.remove();

    map.style.backgroundImage =
        'url("images/bg_home.webp")';

    document.getElementById("homeObjects")
        .classList.remove("hidden");

    hero.classList.add("hidden");

    resetVeteranGlitches();

    document.querySelectorAll(".furniture.damaged")
        .forEach(item => item.classList.remove("damaged"));

    // TODO BGM: 엔딩 전용 음악

    fadeOverlay.style.opacity = "0";

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );
}
// NPC가 침대로 걸어가 잠드는 연출
// NPC가 침대로 걸어가 잠드는 연출
async function npcGoToSleep() {

    const npc = document.getElementById("npc");

    // 기존 위치와 크기 유지
    npc.style.transition = "none";
    npc.style.scale = "1 1";
    npc.style.transformOrigin = "center center";

    // 위치를 유지하면서 왼쪽 바라보기
    npc.style.transform =
        "translate(-50%, -100%) scaleX(-1)";

    npc.style.backgroundPosition = "0% 50%";

    // 이름표 위치 및 방향 보정
    const name = npc.querySelector(".npcName");

    if (name) {
        name.style.animation = "none";
        name.style.left = "50%";
        name.style.top = "5%";
        name.style.translate = "none";
        name.style.scale = "1 1";

        name.style.transform =
            "translate(-50%, -100%) scaleX(-1)";
    }

    const frames = [0, 50, 100, 50];
    let frame = 0;

    // 이동 전 위치 확정
    void npc.offsetWidth;

    npc.style.transition = "left 2.25s linear";
    npc.style.left = "19%";

    const walking = setInterval(() => {

        frame = (frame + 1) % frames.length;

        npc.style.backgroundPosition =
            `${frames[frame]}% 50%`;

        // TODO SFX: NPC 발걸음

    }, 150);

    await new Promise(resolve =>
        setTimeout(resolve, 2250)
    );

    clearInterval(walking);

    npc.style.transition = "none";
    npc.classList.add("hidden");

    // TODO SFX: 침대에 눕는 소리

    const sleepingNpc =
        document.createElement("div");

    sleepingNpc.id = "sleepingNpc";
    sleepingNpc.innerHTML = "";

    document.getElementById("homeObjects")
        .appendChild(sleepingNpc);
}
    // 최종 엔딩 화면
    function showEndingTitle(title, subtitle) {

    dialogueBox.classList.add("hidden");

    const ending = document.createElement("div");

    ending.id = "endingTitle";

    ending.innerHTML = `
        <div class="endingMainTitle">${title}</div>
        <div class="endingSubtitle">${subtitle}</div>
        <div class="endingScore">
            마왕성에 도착한 용사: ${score} / 7
        </div>
        <button id="restartGame">
            타이틀로 돌아가기
        </button>
    `;

    gameScreen.appendChild(ending);
    // SFX: 최종 엔딩 타이틀 등장
    playEndingSound(title === "HAPPY ENDING");

    // TODO BGM: 최종 엔딩 음악

    document.getElementById("restartGame")
        .addEventListener("click", () => {
            location.reload();
        });
}
    // 해피엔딩 - 드디어 휴식
    async function happyEnding() {

    // BGM: 마왕성 음악 중단
    stopBGM();

    await returnHomeForEnding("마왕 토벌 성공!");

    // BGM: 평소 NPC 집 음악
    playBGM("home", 0.15);

    await narratorSpeak("세계에 평화가 찾아왔습니다.");

    await npcSpeak("(드디어.)");

    await npcGoToSleep();

    await narratorSpeak(
        "당신은 세계 평화에 크게 기여하셨습니다."
    );

    await npcSpeak(
        "(난 그냥 집에서 나가라고 한 건데.)"
    );

    await narratorSpeak(
        "이제 무엇을 하실 건가요?"
    );

        await npcSpeak("(잘 거야.)");

    // 잠들기 전 2초간 정적
    await new Promise(resolve =>
        setTimeout(resolve, 2000)
    );

    // NPC가 잠들기 시작함
    setSleepZ(true);

    await narratorSpeak("주무시나요?");

    await npcSpeak("(……)");

    await narratorSpeak("주무시는군요.");

    // 갑자기 잠에서 깨어남
    setSleepZ(false);

    // TODO SFX: 수면 효과음 중단

    // TODO SFX: NPC 전용 언더테일풍 대사 출력음
// 해피엔딩 마지막 대사에서만 재생
await npcSpeak("너도 나가.");

    // 다시 잠들기
    setSleepZ(true);

    await new Promise(resolve =>
        setTimeout(resolve, 2000)
    );

    // 서서히 화면 암전
    fadeOverlay.style.transition = "opacity 1.5s";
    fadeOverlay.style.opacity = "1";

        // BGM: 집 음악 서서히 페이드아웃
    fadeBGM(0, 1500);

    await new Promise(resolve =>
        setTimeout(resolve, 1600)
    );

    // BGM: 해피엔딩 결과 화면 전용 음악
    playBGM("happy", 0.2);

    showEndingTitle(
        "HAPPY ENDING",
        "— 드디어 휴식 —"
    );
}
// NPC 수면 효과 켜기 및 끄기
function setSleepZ(visible) {

    const sleepingNpc =
        document.getElementById("sleepingNpc");

    if (!sleepingNpc) return;

    if (visible) {

        sleepingNpc.innerHTML = `
            <span class="sleepZ">Z</span>
            <span class="sleepZ">Z</span>
            <span class="sleepZ">Z</span>
        `;

        // TODO SFX: 잔잔한 코 고는 소리 (선택)

    } else {

        sleepingNpc.innerHTML = "";

    }
}
// ====================================
// 마왕의 침공 및 강제 이동
// ====================================

async function demonInvasion() {
    // BGM: 침공 경보 연출 중 음악 정지
    stopBGM();
    dialogueBox.classList.add("hidden");

    const warning = document.createElement("div");

    warning.id = "invasionWarning";
    warning.innerHTML = `
    <div class="invasionHeader">
        ⚠ WARNING · WARNING ⚠
    </div>

    <div class="invasionMain">
        마왕군의 침공이 감지되었습니다.
    </div>

    <div class="invasionSub">
        왕국 전역에 최고 단계의 경계령을 발령합니다.
    </div>

    <div class="invasionFooter">
        EMERGENCY ALERT — THREAT LEVEL : MAX
    </div>
`;
    gameScreen.appendChild(warning);

    // TODO BGM: 평화로운 음악 갑자기 중단
    // TODO SFX: 마왕 침공 경보음
    // TODO SFX: 우당탕탕 소리

    gameScreen.classList.add("invasionShake");
    
// SFX: 비상 경보 및 마왕의 접근
playInvasionSiren();

playDemonFootstep();

setTimeout(playDemonFootstep, 1500);
setTimeout(playDemonFootstep, 3000);
    await new Promise(resolve =>
        setTimeout(resolve, 3800)
    );

    fadeOverlay.style.transition = "opacity 0.8s";
    fadeOverlay.style.opacity = "1";

    await new Promise(resolve =>
        setTimeout(resolve, 850)
    );

    warning.remove();

    gameScreen.classList.remove("invasionShake");

    // 집 오브젝트 숨기기
    document.getElementById("homeObjects")
        .classList.add("hidden");

    hero.classList.add("hidden");

    // 마왕성 배경 재사용
    map.style.backgroundImage =
        'url("images/bg_castle.webp")';

    // 마왕성에 NPC 등장
    document.getElementById("castleNpc")?.remove();

    const castleNpc = document.createElement("div");

    castleNpc.id = "castleNpc";

    castleNpc.innerHTML = `
        <div class="npcName">NPC</div>
    `;

    map.appendChild(castleNpc);

    // 암전 상태에서 잠시 정적 유지
await new Promise(resolve =>
    setTimeout(resolve, 1800)
);

// TODO BGM: 웅장한 마왕성 음악

fadeOverlay.style.opacity = "0";
// BGM: 배드엔딩
playBGM("bad", 0.2);
    await new Promise(resolve =>
        setTimeout(resolve, 1500)
    );
}
// ====================================
// 강제 전직 팝업
// ====================================

async function showJobChange() {

    dialogueBox.classList.add("hidden");

    // TODO SFX: 과하게 웅장한 전직 성공 효과음

    const overlay = document.createElement("div");

    overlay.id = "jobChangeOverlay";

    overlay.innerHTML = `
        <div id="jobChangePopup">

            <div class="jobChangeHeader">
                ✦ CLASS CHANGE ✦
            </div>

            <div class="jobChangeTitle">
                마왕성 안내 데스크 직원
            </div>

            <div class="jobChangeSubtitle">
                NPC · 신규 직업
            </div>

            <div class="jobChangeInfo">

                <div class="jobChangeRow">
                    <span>근무 시간</span>
                    <span>24시간</span>
                </div>

                <div class="jobChangeRow">
                    <span>휴무일</span>
                    <span>없음</span>
                </div>

                <div class="jobChangeRow">
                    <span>급여</span>
                    <span>0 G</span>
                </div>

                <div class="jobChangeRow">
                    <span>계약 기간</span>
                    <span class="jobPermanent">
                        영구
                    </span>
                </div>

            </div>

            <button id="jobConfirm">
                확인
            </button>

            <button id="jobReject" disabled>
                거절 (선택 불가)
            </button>

        </div>
    `;

    gameScreen.appendChild(overlay);

    await new Promise(resolve => {

        document.getElementById("jobConfirm")
            .addEventListener("click", event => {

                event.stopPropagation();

                // SFX: 전직 확인 버튼
                playConfirmSound();

                overlay.remove();

                resolve();

            }, { once: true });
    });
}
// ====================================
// 배드엔딩 - 취업 성공
// ====================================

async function badEnding(zeroHeroes = false) {

    await returnHomeForEnding("마왕 토벌 실패!");

    // ====================================
    // 0명 특수 분기
    // ====================================

    if (zeroHeroes) {

        await npcSpeak(
            "(오늘은 좀 쉴 수 있으려나.)"
        );

        await narratorSpeak(
            "당신은 용사를 단 한 명도 내보내지 못했습니다."
        );

        await narratorSpeak(
            "그 결과 새로운 방문객이 해금되었습니다."
        );

        await npcSpeak("(뭐?)");

    } else {

        // ====================================
        // 일반 배드엔딩
        // ====================================

        await npcSpeak(
            "(오늘은 진짜 아무도 안 오네.)"
        );

        await narratorSpeak(
            "좋은 소식과 나쁜 소식이 있습니다."
        );

        await npcSpeak("(좋은 소식부터.)");

        await narratorSpeak(
            "더 이상 용사가 찾아오지 않습니다."
        );

        await npcSpeak("(나쁜 소식은?)");

        await narratorSpeak(
            "대신 마왕이 찾아옵니다."
        );
    }

    // 마왕 침공 및 마왕성 강제 이동
    await demonInvasion();

    await npcSpeak("(여긴 또 어디야.)");

    // ====================================
    // 마왕성 대화
    // ====================================

    if (zeroHeroes) {

        await demonSpeak(
            "용사를 단 한 명도 보내지 않다니."
        );

        await demonSpeak(
            "자네야말로 우리 마왕군에 필요한 인재일세!"
        );

        await narratorSpeak(
            "당신의 뛰어난 업무 능력이 인정받았습니다."
        );

        await showAchievement(
            "마왕님, 여기로 오세요.",
            "단 한 명의 용사도 마왕성에 보내지 마세요.",
            true
        );

        await npcSpeak(
            "(이딴 업적 좀 그만 주라고!!!!!!!!)"
        );

    } else {

        await demonSpeak(
            "자네가 그 유명한 스타트 마을의 NPC인가?"
        );

        await demonSpeak(
            "용사들을 상대하는 실력이 아주 뛰어나다고 들었네."
        );

        await npcSpeak("(아니.)");

        await narratorSpeak(
            "마왕이 당신의 능력을 높이 평가했습니다."
        );
    }

    // ====================================
    // 공통 강제 전직 연출
    // ====================================

    await narratorSpeak(
        "새로운 직업이 해금되었습니다!"
    );

    await showJobChange();

    await npcSpeak("(……)");

    // SFX: 강제 취업 축하 팡파르
    playAchievementSound();

    await narratorSpeak(
        "축하합니다! 취업에 성공하셨습니다."
    );

    await npcSpeak("(차라리 집을 부숴라.)");

    // 마지막 정적
    await new Promise(resolve =>
        setTimeout(resolve, 200)
    );

    // TODO BGM: 배드엔딩 음악 전환

    fadeOverlay.style.transition = "opacity 1.5s";
    fadeOverlay.style.opacity = "1";

    await new Promise(resolve =>
        setTimeout(resolve, 1400)
    );

    showEndingTitle(
        "BAD ENDING",
        "— 취업 성공 —"
    );

    document.getElementById("endingTitle")
        .classList.add("badEnding");
}
// ====================================
// 캐릭터별 대사 출력음
// ====================================

let voiceAudioContext = null;
let voiceTimer = null;

const heroVoices = {
    1: { pitch: 260, type: "square", speed: 65 },
    2: { pitch: 310, type: "square", speed: 45 },
    3: { pitch: 380, type: "triangle", speed: 40, volume: 0.20 },
    4: { pitch: 210, type: "square", speed: 60 },
    5: { pitch: 165, type: "square", speed: 85 },
    6: { pitch: 280, type: "square", speed: 20 },
    7: { pitch: 290, type: "triangle", speed: 55, volume: 0.25 },
    8: { pitch: 190, type: "sawtooth", speed: 65, volume: 0.16 }
};

function playVoiceBlip(voice) {

    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") {
        return;
    }

    const oscillator =
        voiceAudioContext.createOscillator();

    const gain =
        voiceAudioContext.createGain();

    const now = voiceAudioContext.currentTime;

    oscillator.type = voice.type;

    oscillator.frequency.value =
        voice.pitch * (0.95 + Math.random() * 0.1);

    gain.gain.setValueAtTime(voice.volume ?? 0.12, now);

    gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.065
    );

    oscillator.connect(gain);
    gain.connect(voiceAudioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.07);
}

function stopHeroVoice() {
    clearInterval(voiceTimer);
    voiceTimer = null;
}

function playHeroVoice(heroNumber, text) {

    stopHeroVoice();

    const voice = heroVoices[heroNumber];

    if (!voice || !text) return;

    const letters = Array.from(text);
    let index = 0;

    function nextBlip() {

        if (index >= letters.length) {
            stopHeroVoice();
            return;
        }

        const letter = letters[index++];

        if (!/[\s.,!?…()]/.test(letter)) {
            playVoiceBlip(voice);
        }
    }

    nextBlip();

    voiceTimer = setInterval(
        nextBlip,
        voice.speed
    );
}
let currentVoiceHero = 1;
// 사용자 클릭 시 오디오 활성화
function unlockVoiceAudio() {

    if (!voiceAudioContext) {
        voiceAudioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    if (voiceAudioContext.state === "suspended") {
        voiceAudioContext.resume().catch(console.error);
    }
}

document.addEventListener(
    "pointerdown",
    unlockVoiceAudio,
    { capture: true }
);

document.addEventListener(
    "click",
    unlockVoiceAudio,
    { capture: true }
);
// ========================================
// NPC 및 내레이터 전용 대사 효과음
// ========================================

const npcThoughtVoice = {
    speed: 105,
    volume: 0.28
};

const npcRealVoice = {
    pitch: 175,
    type: "square",
    speed: 80,
    volume: 0.23
};

const narratorVoice = {
    pitch: 340,
    type: "triangle",
    speed: 48,
    volume: 0.32
};

// NPC 속마음 전용 도독거리는 타격음
function playThoughtBlip() {

    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") {
        return;
    }

    const ctx = voiceAudioContext;
    const now = ctx.currentTime;

    const oscillator = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    oscillator.type = "triangle";

    const pitch = 480 + Math.random() * 60;

    oscillator.frequency.setValueAtTime(
        pitch, now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        280, now + 0.055
    );

    // 날카로운 소리를 부드럽게 깎기
    filter.type = "lowpass";
    filter.frequency.value = 1100;
    filter.Q.value = 0.5;

    // 부드럽고 짧은 타격감
    gain.gain.setValueAtTime(0.001, now);

    gain.gain.linearRampToValueAtTime(
        npcThoughtVoice.volume, now + 0.006
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.075
    );

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.08);
}

// NPC 및 내레이터 대사 재생
function playCharacterVoice(character, text) {

    stopHeroVoice();

  const voice =
    character === "thought" ? npcThoughtVoice :
    character === "npc" ? npcRealVoice :
    character === "king" ? kingVoice :
    character === "demon" ? demonVoice :
    narratorVoice;

    const letters = Array.from(text);
    let index = 0;

    function nextBlip() {

        if (index >= letters.length) {
            stopHeroVoice();
            return;
        }

        const letter = letters[index++];

        if (/[\s.,!?()]/.test(letter)) {
            return;
        }

        if (character === "thought") {
            playThoughtBlip();
        } else {
            playVoiceBlip(voice);
        }
    }

    nextBlip();

    voiceTimer = setInterval(
        nextBlip, voice.speed
    );
}
// 국왕 및 마왕 전용 목소리
const kingVoice = {
    pitch: 195,
    type: "triangle",
    speed: 75,
    volume: 1.0,
    drum: true
};

const demonVoice = {
    pitch: 95,
    type: "triangle",
    speed: 110,
    volume: 0.8,
    drum: true
};
// SFX: 마왕 침공 비상 경보음
function playInvasionSiren() {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime;

    const siren = ctx.createOscillator();
    const gain = ctx.createGain();

    siren.type = "triangle";

    siren.frequency.setValueAtTime(420, now);

    for (let i = 0; i < 3; i++) {
        siren.frequency.linearRampToValueAtTime(
            780, now + i * 1.5 + 0.75
        );

        siren.frequency.linearRampToValueAtTime(
            420, now + (i + 1) * 1.5
        );
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.2);
    gain.gain.setValueAtTime(0.045, now + 3.4);
    gain.gain.linearRampToValueAtTime(0.001, now + 3.8);

    siren.connect(gain);
    gain.connect(ctx.destination);

    siren.start(now);
    siren.stop(now + 3.8);
}

// SFX: 마왕의 묵직한 발소리
function playDemonFootstep() {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime;

    const bass = ctx.createOscillator();
    const gain = ctx.createGain();

    bass.type = "triangle";

    bass.frequency.setValueAtTime(150, now);
    bass.frequency.exponentialRampToValueAtTime(
        65, now + 0.3
    );

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.75, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.75
    );

    bass.connect(gain);
    gain.connect(ctx.destination);

    bass.start(now);
    bass.stop(now + 0.8);
}
// ========================================
// BGM 관리 시스템
// ========================================

const bgmFiles = {
    title: "title.mp3",
    palace: "palace.mp3",
    village: "village.mp3",
    home: "home.mp3",
    castle: "castle.mp3",
    happy: "happy.mp3",
    bad: "bad.mp3"
};

let currentBGM = null;
let currentBGMName = "";

// TODO FIX: 전체 BGM 음량 조절
const BGM_MASTER_VOLUME = 0.2;
let bgmSource = null;
let bgmGain = null;

function playBGM(name, volume = 0.2, loop = true) {

    if (!bgmFiles[name]) return;

    if (currentBGMName === name &&
        currentBGM && !currentBGM.paused) return;

    stopBGM();

    currentBGM = new Audio(`bgm/${bgmFiles[name]}`);
    currentBGMName = name;
    currentBGM.loop = loop;

    currentBGM.volume = volume;

    if (voiceAudioContext) {

        bgmSource =
            voiceAudioContext.createMediaElementSource(currentBGM);

        bgmGain = voiceAudioContext.createGain();

        bgmGain.gain.value = BGM_MASTER_VOLUME;

        bgmSource.connect(bgmGain);
        bgmGain.connect(voiceAudioContext.destination);

        // iOS에서도 음량 조절이 적용되도록 처리
        const audio = currentBGM;
        const gain = bgmGain;

        let logicalVolume = volume;

        audio.volume = 1;

        Object.defineProperty(audio, "volume", {
            configurable: true,

            get() {
                return logicalVolume;
            },

            set(value) {
                logicalVolume = Math.max(0, Math.min(1, value));
                gain.gain.value =
                    logicalVolume * BGM_MASTER_VOLUME;
            }
        });

        audio.volume = volume;

    } else {
        currentBGM.volume = volume * BGM_MASTER_VOLUME;
    }

    currentBGM.play().catch(error => {
        console.warn("BGM 재생 실패:", name, error);
    });
}

function stopBGM() {

    if (currentBGM) {
        currentBGM.pause();
        currentBGM.currentTime = 0;
    }

    if (bgmSource) bgmSource.disconnect();
    if (bgmGain) bgmGain.disconnect();

    bgmSource = null;
    bgmGain = null;

    currentBGM = null;
    currentBGMName = "";
}

// ========================================
// 파일 효과음 재생 시스템
// ========================================

// ========================================
// SFX: 효과음 미리 불러오기
// ========================================

// ========================================
// SFX: 효과음 관리 시스템
// ========================================

// 효과음별 재생 시작 및 종료 지점 (초)
const sfxSettings = {
    "crash.mp3":   { start: 0.04, end: 1.52 },
    "chest.mp3":   { start: 0.01, end: 2.82 },
    "drop.mp3":    { start: 0.03, end: 1.50 },
    "error.mp3":   { start: 0.59, end: 1.15 },
    "glass.mp3":   { start: 0.02, end: 1.07 },
    "pot.mp3":     { start: 0.06, end: 1.62 },
    "rooster.mp3": { start: 0.04, end: 1.95 },
    "scream.mp3":  { start: 0.12, end: 1.97 },
    "slam.mp3":    { start: 0.20, end: 1.50 },
    "thud.mp3":    { start: 0.01, end: 1.85 }
};

// TODO FIX: 효과음 사전 디코딩
const sfxCache = {};

async function preloadSFX() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!voiceAudioContext) {
        voiceAudioContext = new AudioContextClass();
    }

    await Promise.all(
        Object.keys(sfxSettings).map(async filename => {

            const response = await fetch(`sfx/${filename}`);

            if (!response.ok) {
                throw new Error(filename);
            }

            const data = await response.arrayBuffer();

            sfxCache[filename] =
                await voiceAudioContext.decodeAudioData(data);
        })
    );
}

// SFX: 효과음 즉시 재생
function playSFX(
    filename,
    volume = 0.5,
    rate = 1,
    outside = false
) {

    const buffer = sfxCache[filename];

    if (!buffer || !voiceAudioContext) return;

    const ctx = voiceAudioContext;
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();

    source.buffer = buffer;
    source.playbackRate.value = rate;

    const settings = sfxSettings[filename] || {
        start: 0,
        end: buffer.duration
    };

    if (filename === "slam.mp3") {
        volume *= 0.35;
    }

    if (outside) volume *= 0.65;

    const end = Math.min(settings.end, buffer.duration);
    const duration = (end - settings.start) / rate;

    if (duration <= 0) return;

    const now = ctx.currentTime;

    gain.gain.setValueAtTime(volume, now);

    gain.gain.setValueAtTime(
        volume,
        now + Math.max(0, duration - 0.08)
    );

    gain.gain.linearRampToValueAtTime(
        0,
        now + duration
    );

    source.connect(gain);

    let filter = null;

    if (outside) {

        filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1100;

        gain.connect(filter);
        filter.connect(ctx.destination);

    } else {
        gain.connect(ctx.destination);
    }

    source.onended = () => {
        source.disconnect();
        gain.disconnect();
        if (filter) filter.disconnect();
    };

    source.start(
        now,
        settings.start,
        end - settings.start
    );
}

// BGM: 타이틀 화면 첫 클릭
// 게임 접속 인트로
const introScreen = document.getElementById("introScreen");

introScreen.addEventListener("click", event => {

        if (!gameResourcesReady) return;

    if (introScreen.classList.contains("introFadeOut")) return;

    event.stopPropagation();

    // BGM: 인트로 클릭 시 타이틀 음악 시작
    playBGM("title", 0.2);

    // 인트로 화면 페이드아웃
    introScreen.classList.add("introFadeOut");

    setTimeout(() => {
        introScreen.remove();
    }, 1200);

});

// SFX: 동전 획득 효과음
// SFX: 금속성 동전 획득 효과음
function playCoinSound() {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const intervals = [0, 0.06, 0.14, 0.19, 0.31, 0.37, 0.48];

    intervals.forEach(offset => {
        const time = ctx.currentTime + offset;
        const pitch = 0.85 + Math.random() * 0.3;

        [2300, 3850, 5170, 6800].forEach((freq, i) => {
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = freq * pitch;

            const duration = 0.09 + Math.random() * 0.12;

            gain.gain.setValueAtTime(0.001, time);
            gain.gain.linearRampToValueAtTime(
                0.055 / (i + 1), time + 0.002
            );
            gain.gain.exponentialRampToValueAtTime(
                0.001, time + duration
            );

            oscillator.connect(gain);
            gain.connect(ctx.destination);

            oscillator.start(time);
            oscillator.stop(time + duration + 0.01);
        });
    });
}
// SFX: 집 밖 공통 난장판 효과음
function playOutsideChaos(speed = 1) {
const sounds = [
    // 파일명, 시작 시간(ms), 음량, 재생 속도
    ["slam.mp3",     0, 0.65, 1.1],
    ["crash.mp3",  350, 0.90, 1.0],
    ["glass.mp3",  650, 0.95, 1.1],
    ["thud.mp3",   850, 0.45, 1.2],
    ["thud.mp3",  1050, 0.40, 1.4],
    ["scream.mp3",1150, 0.50, 1.0],
    ["pot.mp3",   1450, 0.75, 1.2],
    ["glass.mp3", 1750, 0.90, 1.3],
    ["crash.mp3", 2100, 0.85, 1.2],
    ["slam.mp3",  2450, 0.60, 1.3],
    ["rooster.mp3",2800, 0.65, 1.0]
];

    sounds.forEach(([file, delay, volume, rate]) => {
        setTimeout(() => {
            playSFX(file, volume, rate * speed, true);
        }, delay / speed);
    });
}
// SFX: 스피드러너 초고속 조사 성공음
function playSpeedrunPickupSound() {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime;

    const pitch = 1100 + Math.random() * 350;

    [1, 1.5].forEach((ratio, i) => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        const time = now + i * 0.035;

        oscillator.type = "sine";
        oscillator.frequency.value = pitch * ratio;

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.15, time + 0.003);
        gain.gain.exponentialRampToValueAtTime(
            0.001, time + 0.09
        );

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(time);
        oscillator.stop(time + 0.1);
    });
}
// SFX: 점프충 전용 뾰잉 효과음
function playJumpSound(outside = false) {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    const pitch = 220 + Math.random() * 60;

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(pitch, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        pitch * 3.5, now + 0.09
    );
    oscillator.frequency.exponentialRampToValueAtTime(
        pitch * 1.5, now + 0.19
    );

    filter.type = "lowpass";
    filter.frequency.value = outside ? 1100 : 6000;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(
        outside ? 0.12 : 0.20, now + 0.008
    );
    gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.22
    );

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.23);
}
// SFX: 아이템 연속 투기 효과음
// SFX: 개별 아이템 뽁 효과음
function playLootPop(outside = false, delay = 0) {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    const pitch = 480 + Math.random() * 220;

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(pitch, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        pitch * 0.65, now + 0.025
    );

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(
        outside ? 0.22 : 0.22, now + 0.002
    );
    gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.045
    );

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.05);
}

// SFX: 집 밖 연속 아이템 투기음
function playLootDumpSound(outside = false) {
    for (let i = 0; i < 16; i++) {
        playLootPop(outside, i * 0.035);
    }
}
// SFX: 인벤토리 부족 용사의 무거운 발걸음
// SFX: 인벤토리 부족 용사의 무거운 발걸음
// SFX: 무거운 발걸음
function playHeavyStep() {
    playSFX("thud.mp3", 0.25, 1.2 + Math.random() * 0.1);
}
// SFX: 인벤토리 부족 경고음
function playInventoryWarning() {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;

    [0, 0.18, 0.9, 1.08].forEach((offset, i) => {
        const now = ctx.currentTime + offset;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        const duration = i % 2 === 1 ? 0.35 : 0.09;

        oscillator.type = "square";
        oscillator.frequency.value = 880;

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.07, now + 0.005);
        gain.gain.setValueAtTime(0.07, now + duration - 0.02);
        gain.gain.exponentialRampToValueAtTime(
            0.001, now + duration
        );

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start(now);
        oscillator.stop(now + duration + 0.01);
    });
}
// SFX: 가구 종류별 파손 효과음
function playFurnitureSound(id) {

    switch (id) {

        // 화분
        case "plant":
            playSFX("pot.mp3", 0.55, 1.1);
            setTimeout(() => {
                playSFX("glass.mp3", 0.35, 1.2);
            }, 100);
            break;

        // 침대
        case "bed":
            playSFX("thud.mp3", 0.15, 1.3);
            break;

        // 냉장고
        case "fridge":
            playSFX("crash.mp3", 0.55, 0.9);
            break;

        // 책장
        case "bookshelf":
            playSFX("crash.mp3", 0.4, 1.3);
            break;

        // 식탁
        case "table":
            playSFX("thud.mp3", 0.4, 1.2);
            setTimeout(() => {
                playSFX("crash.mp3", 0.25, 1.4);
            }, 100);
            break;

        // 의자
        case "chair":
            playSFX("thud.mp3", 0.25, 1.5);
            break;

        // 싱크대
        case "kitchen":
            playSFX("pot.mp3", 0.45, 0.9);
            break;

        // 개밥그릇
        case "petBowl":
            playSFX("pot.mp3", 0.3, 1.7);
            break;
    }
}
// SFX: 도전과제 달성 축하 팡파르
function playAchievementSound() {

    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;

    const notes = [
        [523.25, 0.00, 0.12],
        [659.25, 0.13, 0.12],
        [783.99, 0.26, 0.12],
        [1046.50, 0.39, 0.28],
        [783.99, 0.73, 0.14],
        [1046.50, 0.89, 0.65]
    ];

    notes.forEach(([frequency, delay, duration]) => {

        const now = ctx.currentTime + delay;

        [1, 2].forEach((ratio, index) => {

            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();

            oscillator.type = "triangle";
            oscillator.frequency.value = frequency * ratio;

            gain.gain.setValueAtTime(0.001, now);

            gain.gain.linearRampToValueAtTime(
                index === 0 ? 0.16 : 0.035,
                now + 0.015
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + duration
            );

            oscillator.connect(gain);
            gain.connect(ctx.destination);

            oscillator.start(now);
            oscillator.stop(now + duration + 0.01);

        });
    });
}
// SFX: 공통 전자 효과음 생성
function playGameTone(
    startPitch, endPitch, duration,
    volume = 0.1, type = "triangle", delay = 0
) {
    if (!voiceAudioContext ||
        voiceAudioContext.state !== "running") return;

    const ctx = voiceAudioContext;
    const now = ctx.currentTime + delay;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;

    oscillator.frequency.setValueAtTime(startPitch, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        endPitch, now + duration
    );

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(
        0.001, now + duration
    );

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + duration + 0.01);
}

// SFX: 이스터에그 탐색 뽀잉뽀잉
function playSearchBounce() {
    playGameTone(280, 680, 0.14, 0.09);
    playGameTone(320, 760, 0.14, 0.09, "triangle", 0.23);
}

// SFX: 스피드런 최고 기록 갱신
function playRecordSound() {
    [660, 880, 1100, 1320].forEach((pitch, i) => {
        playGameTone(pitch, pitch, 0.18,
            0.13, "square", i * 0.08);
    });
}

// SFX: 대화 고속 스킵
function playSkipSound() {
    for (let i = 0; i < 5; i++) {
        playGameTone(900, 600, 0.035,
            0.06, "square", i * 0.045);
    }
}

// SFX: 스피드러너 고속 이동
function playDashSound() {
    playGameTone(850, 150, 0.12, 0.07, "triangle");
}

// SFX: 고인물 프로필 팝업
function playProfileSound() {
    playGameTone(520, 780, 0.1, 0.12);
    playGameTone(780, 1560, 0.18,
        0.12, "triangle", 0.1);
}

// SFX: 고인물 순간이동
function playTeleportSound() {
    playGameTone(1800, 120, 0.22, 0.10, "sawtooth");
    playGameTone(220, 1100, 0.16,
        0.07, "triangle", 0.08);
}

// SFX: 물리엔진 버그 진동
function playGlitchShakeSound(duration = 700) {
    for (let i = 0; i < duration; i += 65) {
        const pitch = 80 + Math.random() * 160;

        playGameTone(pitch, pitch * 0.6, 0.055,
            0.10, "sawtooth", i / 1000);
    }
}
// SFX: 게임 시작
function playStartSound() {
    playGameTone(440, 660, 0.12, 0.12);
    playGameTone(660, 880, 0.18, 0.12, "triangle", 0.12);
}

// SFX: 선택지 화면 등장
function playChoiceOpenSound() {
    playGameTone(350, 750, 0.16, 0.09);
}

// SFX: 선택지 마우스 호버
function playHoverSound() {
    playGameTone(650, 850, 0.045, 0.035);
}

// SFX: 선택지 클릭 및 확인
function playConfirmSound() {
    playGameTone(750, 450, 0.09, 0.12);
}

// SFX: 다음 날 전환
function playNextDaySound() {
    playGameTone(523, 523, 0.25, 0.09);
    playGameTone(784, 784, 0.45, 0.09, "sine", 0.2);
}
// BGM: 배경음악 음량 부드럽게 전환
function fadeBGM(targetVolume, duration = 800) {

    if (!currentBGM) return;

    const audio = currentBGM;
    const startVolume = audio.volume;
    const startTime = performance.now();

    function update(now) {

        // 다른 BGM으로 변경되면 중단
        if (currentBGM !== audio) return;

        const progress = Math.min(
            (now - startTime) / duration, 1
        );

        audio.volume = Math.max(0, Math.min(1,
            startVolume +
            (targetVolume - startVolume) * progress
        ));

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}
// SFX: 마왕 토벌 결과 발표
function playResultSound(success) {

    const notes = success
        ? [523, 659, 784, 1047]
        : [392, 330, 262, 196];

    notes.forEach((pitch, i) => {
        playGameTone(
            pitch, pitch,
            i === 3 ? 0.6 : 0.18,
            0.12, "triangle", i * 0.18
        );
    });
}

// SFX: 최종 엔딩 타이틀 등장
function playEndingSound(success) {

    const notes = success
        ? [523, 659, 784, 1047]
        : [196, 233, 294];

    notes.forEach(pitch => {
        playGameTone(
            pitch, pitch, 1.2,
            0.035, "sine"
        );
    });
}
// BGM: 재생 속도 변경
function setBGMRate(rate) {

    if (!currentBGM) return;

    currentBGM.preservesPitch = false;
    currentBGM.playbackRate = rate;
}

// BGM: 음악이 고장 난 것처럼 버벅거리는 효과
function glitchBGM(duration = 250) {

    if (!currentBGM) return;

    const audio = currentBGM;
    const originalVolume = audio.volume;
    const originalRate = audio.playbackRate;

    audio.preservesPitch = false;

    const glitchTimer = setInterval(() => {

        if (currentBGM !== audio) {
            clearInterval(glitchTimer);
            return;
        }

        audio.volume = Math.random() > 0.45
            ? originalVolume : 0;

        const rates = [0.4, 0.6, 1.4, 1.8, 2.0];

        audio.playbackRate =
            rates[Math.floor(Math.random() * rates.length)];

    }, 70);

    setTimeout(() => {

        clearInterval(glitchTimer);

        if (currentBGM === audio) {
            audio.volume = originalVolume;
            audio.playbackRate = originalRate;
        }

    }, duration);
}
// ====================================
// 모바일 화면 크기 자동 보정
// ====================================

function updateMobileGameSize() {

    const gameElement = document.getElementById("game");

    if (!gameElement) return;

    const mobile = window.matchMedia(
        "(pointer: coarse)"
    ).matches;

    if (!mobile) {
        document.documentElement.style.setProperty(
            "--game-vh", "1vh"
        );
        return;
    }

    const gameHeight = gameElement.clientHeight;

    if (gameHeight > 0) {
        document.documentElement.style.setProperty(
            "--game-vh",
            `${gameHeight / 100}px`
        );
    }
}

window.addEventListener("resize", updateMobileGameSize);

window.addEventListener("orientationchange", () => {
    setTimeout(updateMobileGameSize, 300);
});

document.addEventListener(
    "fullscreenchange",
    updateMobileGameSize
);

if (window.visualViewport) {
    window.visualViewport.addEventListener(
        "resize",
        updateMobileGameSize
    );
}

if (typeof ResizeObserver !== "undefined") {
    const mobileGameObserver = new ResizeObserver(
        updateMobileGameSize
    );

    mobileGameObserver.observe(
        document.getElementById("game")
    );
}

updateMobileGameSize();
// ====================================
// TODO FIX: 모바일 이미지 로딩 지연 방지
// ====================================

// TODO FIX: 게임 리소스 사전 로딩

let gameResourcesReady = false;

const gameImageFiles = [
    "bg_castle",
    "bg_home",
    "bg_palace",
    "bg_village",
    "chest_sprite",
    "furniture1",
    "furniture2",
    "hero1",
    "hero1_pose",
    "hero1_sprite",
    "hero2",
    "hero2_excited",
    "hero2_normal",
    "hero2_sprite",
    "hero3",
    "hero3_pose",
    "hero3_sprite",
    "hero4",
    "hero4_pose",
    "hero4_sprite",
    "hero5",
    "hero5_pose",
    "hero5_sprite",
    "hero6",
    "hero6_sprite",
    "hero7",
    "hero7_sprite",
    "hero8",
    "hero8_pose",
    "hero8_sprite",
    "hero8_sprite_aligned",
    "king_sprite",
    "kitchen",
    "npc_sleep",
    "npc_sprite",
    "npc_sprite_aligned",
    "table"
];

const preloadedGameImages = [];

async function loadGameResources() {

    const bar = document.getElementById("loadingBar");
    const text = document.getElementById("loadingText");

    let completed = 0;
    const total = gameImageFiles.length + 1;

    function updateProgress() {

        completed++;

        const percent =
            Math.floor(completed / total * 100);

        bar.style.width = percent + "%";

        text.textContent =
            `게임 리소스 불러오는 중... ${percent}%`;
    }

    try {

        await Promise.all([

            ...gameImageFiles.map(async filename => {

                const image = new Image();

                image.src = `images/${filename}.webp`;

                preloadedGameImages.push(image);

                await image.decode();

                updateProgress();
            }),

            preloadSFX().then(updateProgress)

        ]);

        gameResourcesReady = true;

        bar.style.width = "100%";

        text.textContent =
            "아무 곳이나 클릭 또는 터치하세요.";

    } catch (error) {

        console.error("리소스 로딩 실패:", error);

        text.textContent =
            "로딩 실패. 화면을 새로고침해주세요.";
    }
}

loadGameResources();