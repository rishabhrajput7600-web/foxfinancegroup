$(document).ready(function() {

    // $(".mobileHamp").click(function(){
    //   $(".mobileMenuRight").addClass("active");
    //   $(".mobMenuOverlay").addClass("active");
    // });

    // $(".closeIcon").click(function(){
    //   $(".mobileMenuRight").removeClass("active");
    //   $(".mobMenuOverlay").removeClass("active");
    // });  





    $(".closeIcon").click(function() {
        $(".navbar").removeClass("active");
        $(".navbar").removeClass("active");
    });

    $(".closeIcon").click(function() {
        $(".overlay").removeClass("active");
        $(".overlay").removeClass("active");
    });




    $(window).scroll(function() {
        var sticky = $('header'),
            scroll = $(window).scrollTop();

        if (scroll >= 1) sticky.addClass('fixed');
        else sticky.removeClass('fixed');
    });







    // start tabing js

    $(document).ready(function() {
        $('.clickme a').click(function() {
            $('.clickme a').removeClass('activelink');
            $(this).addClass('activelink');
            var tagid = $(this).data('tag');
            $('.list').removeClass('active').addClass('hide');
            $('#' + tagid).addClass('active').removeClass('hide');
        });
    });


    // end tabing js




    // start navbar js




    const navbarMenu = document.getElementById("navbar");
    const burgerMenu = document.getElementById("burger");
    const overlayMenu = document.querySelector(".overlay");

    // Show and Hide Navbar Function
    const toggleMenu = () => {
        navbarMenu.classList.toggle("active");
        overlayMenu.classList.toggle("active");
    };

    // Collapsible Mobile Submenu Function
    const collapseSubMenu = () => {
        navbarMenu
            .querySelector(".menu-dropdown.active .submenu")
            .removeAttribute("style");
        navbarMenu.querySelector(".menu-dropdown.active").classList.remove("active");
    };

    // Toggle Mobile Submenu Function
    const toggleSubMenu = (e) => {
        if (e.target.hasAttribute("data-toggle") && window.innerWidth <= 992) {
            e.preventDefault();
            const menuDropdown = e.target.parentElement;

            // If Dropdown is Expanded, then Collapse It
            if (menuDropdown.classList.contains("active")) {
                collapseSubMenu();
            } else {
                // Collapse Existing Expanded Dropdown
                if (navbarMenu.querySelector(".menu-dropdown.active")) {
                    collapseSubMenu();
                }

                // Expanded the New Dropdown
                menuDropdown.classList.add("active");
                const subMenu = menuDropdown.querySelector(".submenu");
                subMenu.style.maxHeight = subMenu.scrollHeight + "px";
            }
        }
    };

    // Fixed Resize Window Function
    const resizeWindow = () => {
        if (window.innerWidth > 992) {
            if (navbarMenu.classList.contains("active")) {
                toggleMenu();
            }
            if (navbarMenu.querySelector(".menu-dropdown.active")) {
                collapseSubMenu();
            }
        }
    };

    // Initialize Event Listeners
    burgerMenu.addEventListener("click", toggleMenu);
    overlayMenu.addEventListener("click", toggleMenu);
    navbarMenu.addEventListener("click", toggleSubMenu);
    window.addEventListener("resize", resizeWindow);





    // end navbar js








    var btn = $('#btn_scrol');

    $(window).scroll(function() {
        if ($(window).scrollTop() > 450) {
            btn.addClass('btn_show');
        } else {
            btn.removeClass('btn_show');
        }
    });



});

$(document).ready(function() {
    var btn = $('.live-chat');

    $(window).scroll(function() {
        if ($(window).scrollTop() > 450) {
            btn.addClass('live_show');
        } else {
            btn.removeClass('live_show');
        }
    });
});