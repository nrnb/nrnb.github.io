/**
 * Created by kono on 2014/03/20.
 */

    var navbarText =
    '<div class="navbar navbar-inverse navbar-fixed-top">' +
    '<div class="navbar-inner">' +
        '<div class="container">' +
            '<a class="brand" href="index.html">' +
                '<img src="images/NRNB_white_22.png" alt="image"/>' +
            '</a>' +
            '<ul class="nav">' +
                '<li class="dropdown">' +
                    '<a href="#" class="dropdown-toggle">About <b class="caret"></b></a>' +
                    '<ul class="dropdown-menu">' +
                        '<li><a href="about-nb.html">What is Network Biology?</a></li>' +
                        '<li><a href="people.html">NRNB Team</a></li>' +
                        '<li><a href="people.html#partners">Partners</a></li>' +
                        '</li>' +
                    '</ul>' +
                '</li>' +
                '<li class="dropdown">' +
                    '<a href="#" class="dropdown-toggle">Research <b class="caret"></b></a>' +
                    '<ul class="dropdown-menu">' +
                        '<li class="dropdown-submenu">' +
                            '<a href="#">Projects</a>' +
                            '<ul class="dropdown-menu" id="projects-menu">' +
                                '<li><a href="projects.html"><b>Projects</b></a></li>' +
                                '<li class="divider"></li>' +
                                '<li>' +
                                    '<a href="projects.html#a-tab">' +
                                    'Theme 1: Differential Networks' +
                                    '</a>' +
                                '</li>' +
                                '<li>' +
                                    '<a href="projects.html#b-tab">' +
                                    'Theme 2: From Descriptive to Predictive' +
                                    '</a>' +
                                '</li>' +
                                '<li>' +
                                    '<a href="projects.html#c-tab">' +
                                    'Theme 3: Multi-scale Network Representations' +
                                    '</a>' +
                                '</li>' +
                            '</ul>' +
                        '</li>' +
                        '<li><a href="https://www.ncbi.nlm.nih.gov/pubmed/?term=GM103504" target="_blank">Publications</a></li>' +
                    '</ul>' +
                '</li>' +
                '<li class="dropdown">' +
                    '<a href="#" class="dropdown-toggle">Tools <b class="caret"></b></a>' +
                    '<ul class="dropdown-menu" id="tools-menu">' +
                    '<li><a href="tools-wall.html"><b>Tools</b></a></li>' +
                    '<li class="divider"></li>' +
            '<li><a href="tools.html#amatreader-tab">aMatReader</a></li>' +
                    '<li><a href="tools.html#cbioportal-tab">cBio Portal</a></li>' +  
                    '<li><a href="tools.html#clustermaker-tab">clusterMaker</a></li>' + 
            '<li><a href="tools.html#cyanimator-tab">CyAnimator</a></li>' +
                    '<li><a href="tools.html#cynitoolbox-tab">Cyni Toolbox</a></li>' +  
                    '<li><a href="tools.html#cytoscape-tab">Cytoscape</a></li>' +
                    '<li><a href="tools.html#cytoscapejs-tab">Cytoscape.js</a></li>' +
                    '<li><a href="tools.html#cytoscapeappstore-tab">Cytoscape App Store</a></li>' +
                    '<li><a href="tools.html#enrichmentmap-tab">Enrichment Map</a></li>' +  
                    '<li><a href="tools.html#genemania-tab">GeneMANIA</a></li>' +  
                    '<li><a href="tools.html#gestodifferent-tab">GeStoDifferent</a></li>' +   
                    '<li><a href="tools.html#mosaic-tab">Mosaic</a></li>' +   
            '<li><a href="tools.html#mcds-tab">MCDS</a></li>' + 
                    '<li><a href="tools.html#ndex-tab">NDEx</a></li>' +   
                    '<li><a href="tools.html#nexo-tab">NeXO</a></li>' +    
                    '<li><a href="tools.html#noa-tab">NOA</a></li>' +  
                    '<li><a href="tools.html#noctua-tab">Noctua</a></li>' +
                    '<li><a href="tools.html#pathvisio-tab">PathVisio</a></li>' +
                    '<li><a href="tools.html#pihelper-tab">PiHelper</a></li>' +
            '<li><a href="tools.html#setsapp-tab">setsApp</a></li>' +
            '<li><a href="tools.html#string-tab">stringApp</a></li>' +
                    '<li><a href="tools.html#wikipathways-tab">WikiPathways</a></li>' +  
                    '<li><a href="tools.html#wordcloud-tab">WordCloud</a></li>' +
                    '<li class="divider"></li>' +
                    '<li><a href="training.html#tutorials-tab">How to Get Started</a></li>' +
                    '</ul>' +
                '</li>' +
                '<li class="dropdown">' +
                    '<a href="#" class="dropdown-toggle">Training <b class="caret"></b></a>' +
                    '<ul class="dropdown-menu" id="training-menu">' +
                    '<li><a href="training.html"><b>Training</b></a></li>' +
                    '<li class="divider"></li>' +
                    '<li><a href="training.html#events-tab">Events</a></li>' +
                    '<li><a href="training.html#courses-tab">Courses</a></li>' +
                    '<li><a href="training.html#tutorials-tab">Tutorials</a></li>' + 
                    '<li class="divider"></li>' +
                    '<li><a href="testimonials.html">Testimonials</a></li>' +
                    '</ul>' +
                '</li>' +
                '<li class="dropdown">' +
                    '<a href="#" class="dropdown-toggle">Collaboration <b class="caret"></b></a>' +
                    '<ul class="dropdown-menu">' +
                    '<li><a href="outreach.html"><b>Collaboration</b></a></li>' +
                        '<li class="divider"></li>' +
                        '<li><a href="gsoc.html">Google Summer of Code</a></li>' +
                        /**'<li><a href="academy.html">NRNB Academy</a></li>' + */
                        '<li><a href="competitions.html">NRNB Competitions</a></li>' +
                        '<li><a href="testimonials.html#collab-tab">Testimonials</a></li>' +
                        '<li class="divider"></li>' +
                        '<li><a href="outreach.html">Collaboration Request</a></li>' + 
                    '</ul>' +
                '</li>' +
            '</ul>' +
        '</div>' +
    '</div>' +
    '</div>';
    $(document).ready(function() {
        var dropdowns = $('.navbar .dropdown');
        var toggles = dropdowns.children('.dropdown-toggle');

        function setExpanded(dropdown, expanded) {
          $(dropdown).children('.dropdown-toggle').attr('aria-expanded', String(expanded));
        }

        function closeMenu(dropdown) {
          $(dropdown).find('.dropdown-menu').stop(true, true).hide();
          setExpanded(dropdown, false);
        }

        toggles.attr({ role: 'button', 'aria-expanded': 'false' });

        // Show the dropdown menu on hover
        dropdowns.hover(function() {
          $(this).find('.dropdown-menu').stop(true, true).delay(200).fadeIn(300);
          setExpanded(this, true);
        }, function() {
          $(this).find('.dropdown-menu').stop(true, true).delay(200).fadeOut(300);
          setExpanded(this, false);
        });

        // Enter and screen readers trigger a click with detail 0. Real mouse
        // clicks and taps are skipped because hover already handles them.
        toggles.on('click', function(ev) {
          if (ev.originalEvent && ev.originalEvent.detail !== 0) {
            return;
          }
          ev.preventDefault();
          var dropdown = this.parentNode;
          if ($(this).attr('aria-expanded') === 'true') {
            closeMenu(dropdown);
          } else {
            $(dropdown).find('.dropdown-menu').stop(true, true).show();
            setExpanded(dropdown, true);
          }
        });

        // Links do not respond to Space by default, but buttons should.
        toggles.on('keydown', function(ev) {
          if (ev.which === 32) {
            ev.preventDefault();
            this.click();
          }
        });

        // Escape closes the menu and returns focus to its toggle.
        dropdowns.on('keydown', function(ev) {
          var toggle = $(this).children('.dropdown-toggle');
          if (ev.which === 27 && toggle.attr('aria-expanded') === 'true') {
            closeMenu(this);
            toggle.focus();
          }
        });

        // Close the menu when focus leaves it, unless the mouse is over it.
        dropdowns.on('focusout', function(ev) {
          if (!$.contains(this, ev.relatedTarget) && !$(this).is(':hover')) {
            closeMenu(this);
          }
        });
      });

var footerText =
    '<div class="belt black">' +
        '<div class="container">' +
                '<p>' +
                'The National Resource for Network Biology is an NIH Biomedical ' +
                'Technology Research Center (BTRC) that was supported by the National Institute ' +
                'of General Medical Sciences (NIGMS) under grant P41 GM103504 from 2011-2025.' +
                '</p>' +
                '<p>' +
                '&copy; NRNB, 2026 <i class="icon-envelope icon-white"></i> ' +
                '<a href="mailto:help@nrnb.org">contact us</a>' +
                '</p>' +
        '</div>' +
    '</div>';

var googleAnalytics = 
    '<!-- Google tag (gtag.js) -->' +
    "<script async src='https://www.googletagmanager.com/gtag/js?id=G-YSBTBF5042'></script>" +
    '<script>' +
    'window.dataLayer = window.dataLayer || [];' +
    'function gtag(){dataLayer.push(arguments);}' +
    "gtag('js', new Date());" +
    "gtag('config', 'G-YSBTBF5042');" +
    '</script>';

$('head').append(googleAnalytics);

// Insert Nav Bar right after <body> tag.
$('body').prepend(navbarText);

// Insert footer at the end of document.
$('footer').append(footerText);


// For switching tab
$(function () {
    function selectTab(target) {
        console.log('EnterNew: ' + target);
        var activeTab = $('[href=' + target + ']');
        activeTab && activeTab.tab('show');
        window.scrollTo(0, 0);
    }

    $(document).ready(selectTab(location.hash));

    $('#tools-menu').click(function(ev) {
        var locHash = ev.target.href.split("#");
        selectTab('#' + locHash[1]);
    });
    $('#projects-menu').click(function(ev) {
        var locHash = ev.target.href.split("#");
        selectTab('#' + locHash[1]);
    });
    $('#training-menu').click(function(ev) {
        var locHash = ev.target.href.split("#");
        selectTab('#' + locHash[1]);
    });
});
