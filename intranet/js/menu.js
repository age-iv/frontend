if ($("#menu").length > 0) {
    
    document.addEventListener(
        "DOMContentLoaded", () => {
            
            const menu = new Mmenu("#menu", {
                "offCanvas": {
                    "position": "left-front"
                },
                "navbar":
                    {
                        "titleLink": "anchor",
                    },
                "navbars": [
                    {
                        "position": "top",
                        "content": [
                            "        <div class=\"menu-head_mob\">\n" +
                            "          <div class=\"menu-head_mob__top\">\n" +
                            "            <div class=\"close-button\" id=\"close-button\"></div><a class=\"logo-block\" href=\"javascript:void(0);\">\n" +
                            "              <div class=\"logo logo-header\"></div>\n" +
                            "              <div class=\"logo-text\">Корпоративный портал</div></a>\n" +
                            "          </div>\n" +
                            "          <div class=\"menu-head_mob__bottom\"><a class=\"user-block\" href=\"javascript:void(0);\">\n" +
                            "                <div class=\"user-block__photo user-block__photo_citilink photo-small\">\n" +
                            "                  <div class=\"user-block__photo--inner\"><img class=\"user-block__img\" src=\"img/user-photo-big.png\" alt=\"\" title=\"\">\n" +
                            "                    <!-- юзер без фото--><img class=\"user-block__img d-none\" src=\"img/empty-man.png\" alt=\"\" title=\"\">\n" +
                            "                  </div>\n" +
                            "                  <div class=\"staffer-status staffer-status_at-work\"></div>\n" +
                            "                </div>\n" +
                            "              <div class=\"user-block__desc\">\n" +
                            "                <div class=\"user-block__name\">Константин <br>Константинопольский</div>\n" +
                            "              </div></a></div>\n" +
                            "        </div>\n"
                        
                        ]
                    }
                ],
                "theme": "light"
            });
            const api = menu.API;
            
            document.querySelector("#close-button").addEventListener(
                    "click", () => {
                        api.close();
                    }
                );
        }
    );
    
    
}
