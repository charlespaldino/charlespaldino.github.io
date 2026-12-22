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

        $preview.on("mouseenter", function ()
        {
            if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

            var $image = $(this).find("img");
            $(".live_site_preview_popout").remove();
            $("<img>").addClass("live_site_preview_popout").attr({ src: website.preview_image, alt: "", "aria-hidden": "true" }).css("width", $image.width() * 2.75 + "px").appendTo("body");
        }).on("mouseleave", function ()
        {
            $(".live_site_preview_popout").remove();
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
