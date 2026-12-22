function PortfolioLiveWebsite()
{
}

PortfolioLiveWebsite.prototype.getHTML = function (target_id)
{
    fetch('assets/data/liveportfolio.json')
        .then((response) => response.json())
        .then((json) => {
            console.log("Loaded Live Websites from JSON");
            this.fillHTML(target_id, json.liveportfolio);
        }).catch((error) => {
            console.log(error);
        });
};

PortfolioLiveWebsite.prototype.fillHTML = function (target_id, categories)
{
    var $target = $(target_id).empty();
    var $menu = $("#nav_ul_live_dropdown").empty();
    $target.append("<center><h1 class='resume_section_cardlesstitle'><span>Live Websites</span></h1></center>");

    for (var category of categories)
    {
        var $section = $("<section>").addClass("live_sites_category");
        $section.append($("<h3>").addClass("live_sites_category_title").text(category.category));
        var $row = $("<div>").addClass("row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3");

        if ($menu.children().length > 0) $menu.append("<li><hr class='dropdown-divider'></li>");

        for (var website of category.websites)
        {
            $row.append($("<div>").addClass("col").append(this.getCardHTML(website)));
            var $link = $("<a>").addClass("dropdown-item live_site_menu_link").attr({ href: website.url, target: "_blank", rel: "noopener noreferrer" });

            if (website.menu_icon) $link.append($("<img>").addClass("live_site_menu_icon").attr({ src: website.menu_icon, alt: "" }));

            $link.append($("<span>").text(website.name + " - " + category.category));
            $menu.append($("<li>").append($link));
        }

        $section.append($row);
        $target.append($section);
    }
};

PortfolioLiveWebsite.prototype.getCardHTML = function (website)
{
    var $card = $("<a>").addClass("card live_site_card h-100").attr({ href: website.url, target: "_blank", rel: "noopener noreferrer" });
    $card.append($("<div>").addClass("live_site_logo").append($("<img>").attr({ src: website.logo, alt: website.name })));

    var $preview = $("<div>").addClass("live_site_preview");
    if (website.preview_image)
    {
        $preview.append($("<img>").attr({ src: website.preview_image, alt: website.name + " website preview", loading: "lazy" }));

        var popout_animation;

        $preview.on("mouseenter", function ()
        {
            if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

            if (popout_animation && popout_animation.effect.target.isConnected)
            {
                if (popout_animation.playbackRate < 0) popout_animation.reverse();
                return;
            }

            var image = $(this).find("img")[0];
            if (!image.naturalWidth) return;

            var source = image.getBoundingClientRect();
            var ratio = image.naturalWidth / image.naturalHeight;
            var source_width = Math.min(source.width, source.height * ratio);
            var source_height = source_width / ratio;
            var target_width = Math.min(source_width * 2.75, window.innerWidth * .94, window.innerHeight * .90 * ratio, image.naturalWidth);
            var target_height = target_width / ratio;

            var start = { left: Math.round(source.left + (source.width - source_width) / 2) + "px", top: Math.round(source.top + (source.height - source_height) / 2) + "px", width: Math.round(source_width) + "px", height: Math.round(source_height) + "px" };
            var end = { left: Math.round((window.innerWidth - target_width) / 2) + "px", top: Math.round((window.innerHeight - target_height) / 2) + "px", width: Math.round(target_width) + "px", height: Math.round(target_height) + "px" };

            $(".live_site_preview_popout").remove();
            var $popout = $("<img>").addClass("live_site_preview_popout").attr({ src: image.currentSrc, alt: "", "aria-hidden": "true" }).css(end).appendTo("body");
            var duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 500;
            var animation = $popout[0].animate([start, end], { duration: duration, easing: "ease-in-out", fill: "both" });

            popout_animation = animation;
            animation.onfinish = function ()
            {
                if (animation.playbackRate < 0) $popout.remove();
            };
        }).on("mouseleave", function ()
        {
            if (popout_animation && popout_animation.effect.target.isConnected && popout_animation.playbackRate > 0) popout_animation.reverse();
        });
    }
    else
    {
        $preview.append($("<span>").text("Preview coming soon"));
    }
    $card.append($preview);

    var $body = $("<div>").addClass("card-body");
    $body.append($("<p>").addClass("live_site_description").text(website.description));
    var $skills = $("<div>").addClass("live_site_skills");

    for (var skill of website.skills)
    {
        $skills.append($("<span>").addClass("badge rounded-pill bg-secondary").text(skill));
    }

    $body.append($skills);
    $card.append($body);
    return $card;
};
