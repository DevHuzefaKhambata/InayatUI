var winWidth = 0;
var winHeight = 0;
winWidth = $(window).width();
winHeight = $(window).height();


var AppSettings = {
    DEBUGMODE: true //change to turn on/off console.log statements
};
var Main = {
    run: function() {
        Debug.log("Add run code to Main.run:function();");

        navContentHgt.init();
        searchExpand.init();
        innerScroll.init();
        dateTimePicker.init();
        activeNavigation.init();
        dashBoardCurrentStatusModal.init();
        receiptModalPdf.init();
        fixedHeaderTableScroll.init();
    },
    resize: function() {
        winWidth = $(window).width();
        winHeight = $(window).height();

    },
    scroll: function() {

    },
    load: function() {

    }
};

var Debug = {

    log: function(str) {

        if (AppSettings.DEBUGMODE) {
            try {} catch (e) {}
        }
    }

};

var innerScroll = {

    init: function() {



        $(".upcomingBooking ul").mCustomScrollbar({
          
            theme: "mmsTheme",
            scrollButtons: {
                enable: false
            },
            mouseWheel: { preventDefault: true },
            scrollbarPosition: 'inside',
            autoExpandScrollbar: true,

        });

        $(".bookingStatusContent .tab-content .tab-pane").mCustomScrollbar({
           
             theme: "mmsTheme",
            scrollButtons: {
                enable: false
            },
            mouseWheel: { preventDefault: true },
            scrollbarPosition: 'inside',
            autoExpandScrollbar: true,

        });

        $(".receiptContainer").mCustomScrollbar({
            theme: "mmsTheme"

        });

    },
};

var sidenavScroll = {

    init: function() {

        $(".navContent").mCustomScrollbar({
            theme: "mmsTheme"

        });

    },
};

var navContentHgt = {

    init: function() {

        var btmGraphicOffsetTop = $(".bottomCrown").offset().top;
        var graphicHgt = $(".crown").height();

        if (btmGraphicOffsetTop > (winHeight - graphicHgt)) {
            sidenavScroll.init();
            $('.navContent').css({ 'height': 'calc(100% - ' + (graphicHgt * 2) + 'px)' });

        } else {

            $('.navContent').css({ 'height': 'auto' });
        }
    },
};

var searchExpand = {

    init: function() {
        $(".searchIcon").click(function() {
            $(this).siblings(".search").toggleClass("expanded");
        });
    }
};
var activeNavigation = {

    init: function() {
        var path = window.location.href; // because the 'href' property of the DOM element is the absolute path
        $('.sidenav ul li a').each(function() {
            if (this.href === path) {
                $(this).addClass('active');
            }
        });
    }
};
var dateTimePicker = {

    init: function() {
        $('.dateTimePick').datetimepicker({

            sideBySide: true,

            //debug:true,
            showClose: true,
            icons: {

                time: 'fas fa-clock',
                date: 'fa fa-calendar',
                up: 'fa fa-chevron-up',
                down: 'fa fa-chevron-down',
                previous: 'fa fa-chevron-left',
                next: 'fa fa-chevron-right',
                today: 'fa fa-crosshairs',
                clear: 'fa fa-trash-o',
                close: 'fa fa-times'
            }


        });

        $(".datePick").datetimepicker({

            format: 'DD/MM/YYYY',
            //debug:true,

            icons: {
                time: 'fas fa-clock',
                date: 'fa fa-calendar',
                up: 'fa fa-chevron-up',
                down: 'fa fa-chevron-down',
                previous: 'fa fa-chevron-left',
                next: 'fa fa-chevron-right',
                today: 'fa fa-crosshairs',
                clear: 'fa fa-trash-o',
                close: 'fa fa-times'
            }


        });

        $(".timePick").datetimepicker({

            format: 'H:s',

            sideBySide: true,

            //debug:true,

            icons: {

                time: 'fas fa-clock',
                date: 'fa fa-calendar',
                up: 'fa fa-chevron-up',
                down: 'fa fa-chevron-down',
                previous: 'fa fa-chevron-left',
                next: 'fa fa-chevron-right',
                today: 'fa fa-crosshairs',
                clear: 'fa fa-trash-o',
                close: 'fa fa-times'

            }


        });
    }
};
var dashBoardCurrentStatusModal = {
    init: function() {
        $('.currentStatusModal').on('show.bs.modal', function(event) {
            var button = $(event.relatedTarget) // Button that triggered the modal
            var recipient = button.data('whatever') // Extract info from data-* attributes
            // If necessary, you could initiate an AJAX request here (and then do the updating in a callback).
            // Update the modal's content. We'll use jQuery here, but you could use a data binding library or other methods instead.
            var modal = $(this)
            modal.find('.modal-title').text(recipient);

        })
    }

};

var receiptModalPdf = {
    init: function() {
        $('.receiptModal').on('show.bs.modal', function(event) {
            var button = $(event.relatedTarget) // Button that triggered the modal
            var imgSrc = $(button).find('img').attr("src").split(".").shift();; // Extract info from data-* attributes
            console.log(imgSrc);
            // Update the modal's content. We'll use jQuery here, but you could use a data binding library or other methods instead.
            var modal = $(this)
            modal.find('iframe').attr("src", imgSrc + ".pdf");

        })
    }

};
var fixedHeaderTableScroll = {

    init: function() {

 

        $(".table-fixed tbody").mCustomScrollbar({
            theme: "light-3",
            scrollButtons: {
                enable: false
            },
            mouseWheel: { preventDefault: true },
            scrollbarPosition: 'inside',
            autoExpandScrollbar: true,
            theme: 'dark',
            axis: "yx",
            setWidth: "auto"
        });

    },
};


$(document).ready(function() {
    Main.run();


});

$(window).scroll(function() {
    Main.scroll();
});

$(window).resize(function() {
    Main.resize();
    navContentHgt.init();
});
// $(window).load(function() {
//   Main.load();
// });

$(window).on('load', function() { Main.load();


 });

/*****************/