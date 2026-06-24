$(document).ready(function () { // 문서준비이벤트

    $(document).ready(function() {
    $(window).on('scroll', function() {
        // #resume 섹션의 위치 계산
        var resumeOffset = $('#resume').offset().top;
        var windowScroll = $(window).scrollTop();
        var windowHeight = $(window).height();

        // 사용자의 스크롤이 #resume 섹션이 화면 밑에서 올라와 보이기 시작할 때
        if (windowScroll > resumeOffset - windowHeight + (windowHeight * 0.2)) {
            $('#resume').addClass('active');
            }
        });
    });

    //index.html
    //탑버튼

    $('.gotop').hide();

    $(window).scroll(function () {
        /* 1000px 이하로 내려가면 top버튼이 보임 안내려가면 안보임  */
        if ($(this).scrollTop() > 600) {
            $('.gotop').fadeIn();
        } else {
            $('.gotop').fadeOut();
        }
    });


    $('.gotop').click(function () {
        $('html,body').animate({
            scrollTop: '0'

        }, 1500); /* 1.5초/ 단어도 됨- slow */
    });




    //index.html
    const $text = document.querySelector(".txt_change");

    // 글자 모음
    const letters = [
        "웹 디자이너",
        "웹 퍼블리셔",
        "UI/UX 디자이너"
    ];

    // 글자 입력 속도
    const speed = 100;
    let i = 0;

    // 타이핑 효과
    const typing = async () => {
        const letter = letters[i].split("");

        while (letter.length) {
            await wait(speed);
            $text.innerHTML += letter.shift();
        }

        // 잠시 대기
        await wait(1000);

        // 지우는 효과
        remove();
    }

    // 글자 지우는 효과
    const remove = async () => {
        const letter = letters[i].split("");

        while (letter.length) {
            await wait(speed);

            letter.pop();
            $text.innerHTML = letter.join("");
        }

        // 다음 순서의 글자로 지정, 타이핑 함수 다시 실행
        i = !letters[i + 1] ? 0 : i + 1;
        typing();
    }

    // 딜레이 기능 ( 마이크로초 )
    function wait(ms) {
        return new Promise(res => setTimeout(res, ms))
    }

    // 초기 실행
    setTimeout(typing, 1000);







    //graphics.html
    //modal
    $('.list_bg, .list_view').hide();

    $('.modal02').click(function () {
        $('.view02, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.modal03').click(function () {
        $('.view03, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.modal04').click(function () {
        $('.view04, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.modal05').click(function () {
        $('.view05, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.modal06').click(function () {
        $('.view06, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.modal07').click(function () {
        $('.view07, .list_bg').fadeIn();
        $('body').css("overflow", "hidden");
    });

    $('.list_bg .close').click(function () {
        $('.list_view, .list_bg').fadeOut();
        $('body').css("overflow", "scroll");
    });

    


});

