const { createApp, ref } = Vue;
const { createVuetify } = Vuetify;

const vuetify = createVuetify();

const App = {
    setup() {
    const subjects = [
        { clientName: "Lowen",
        firstUserAction: "Stretch",
        secondUserAction: "Run",
        thirdUserAction: "Squat",
        buttonX: "49.89%", 
        buttonY: "18.34%", 
        cardX: "60%", 
        cardY: "60%",
        showGameplayCard: ref(false),
        userAction1: ref(null),
        userAction2: ref(null),
        userAction3: ref(null),
        result: ref(null)
        },
        { clientName: "Grace",
        firstUserAction: "Run",
        secondUserAction: "Run",
        thirdUserAction: "Stretch",
        buttonX: "80%", 
        buttonY: "70%", 
        cardX: "79.87%", 
        cardY: "40.51%",
        showGameplayCard: ref(false),
        userAction1: ref(null),
        userAction2: ref(null),
        userAction3: ref(null),
        result: ref(null)
        },
        { clientName: "Kate",
        firstUserAction: "Stretch",
        secondUserAction: "Squat",
        thirdUserAction: "Stretch",
        buttonX: "60%", 
        buttonY: "70.34%", 
        cardX: "49.77%", 
        cardY: "24.35%",
        showGameplayCard: ref(false),
        userAction1: ref(null),
        userAction2: ref(null),
        userAction3: ref(null),
        result: ref(null)
        },
        { clientName: "April",
        firstUserAction: "Run",
        secondUserAction: "Stretch",
        thirdUserAction: "Squat",
        buttonX: "35%",
        buttonY: "55%",
        cardX: "80%",
        cardY: "65%",
        showGameplayCard: ref(false),
        userAction1: ref(null),
        userAction2: ref(null),
        userAction3: ref(null),
        result: ref(null)
        },
        { clientName: "Ben",
        firstUserAction: "Squat",
        secondUserAction: "Run",
        thirdUserAction: "Stretch",
        buttonX: "70%",
        buttonY: "40%",
        cardX: "42%",
        cardY: "50%",
        showGameplayCard: ref(false),
        userAction1: ref(null),
        userAction2: ref(null),
        userAction3: ref(null),
        result: ref(null)
        }
    ];

    const showReferenceCard = ref(false);

    function toggleOpenCloseReferenceCard() {
        showReferenceCard.value = !showReferenceCard.value;
    }

    function toggleOpenCloseGameplayCard(subject) {
        subject.showGameplayCard.value = !subject.showGameplayCard.value;
    }

    function recordUserAction(subject,action) {
        if (subject.userAction1.value && subject.userAction2.value && subject.userAction3.value) {
            resetUserActions(subject);
        }
        if(subject.userAction1.value === null) {
            subject.userAction1.value = action;
        } else if (subject.userAction2.value === null) {
            subject.userAction2.value = action;
        } else if (subject.userAction3.value === null) {
            subject.userAction3.value = action;
        }
    }

    function validateResult(subject) {
        if (subject.userAction1.value === subject.firstUserAction &&
            subject.userAction2.value === subject.secondUserAction &&
            subject.userAction3.value === subject.thirdUserAction) {
                subject.result.value = "Your client is strong!"
            } else {
                subject.result.value = "Your client is weak!"
            }
    }

    function resetUserActions(subject) {
        subject.userAction1.value = null;
        subject.userAction2.value = null;
        subject.userAction3.value = null;
        subject.result.value = null;
    }

    return {
        subjects,
        showReferenceCard,
        toggleOpenCloseReferenceCard,
        toggleOpenCloseGameplayCard,
        recordUserAction,
        validateResult
    };
}
};

createApp(App).use(vuetify).mount('#app')