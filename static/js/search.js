$(document).ready(function () {
    $("#search").on("keyup", function () {
        var search = $(this).val();
        if (search !== "") {
            $.ajax({
                url: "u_action.php",
                type: 'GET',
                cache: false,
                dataType: 'json',
                data: {"search": search, "command": "get_val"},
                success: function (data, textStatus, jqXHR) {

                    var op = data.body;


                    var len = op.length;
                    $("#drop").empty();
                    for (var i = 0; i < len; i++) {


                        $("#drop").append("<li value='" + op[i].room_rid + "'>" + op[i].room_type + "</li>");
                    }
                    $("#drop").fadeIn();
                }
            });
        } else {
            $("#drop").html("");
            $("#drop").fadeOut();
        }
    });

    $(document).on("click", "li", function () {
        $('#search').val($(this).text());
        $("#drop").fadeOut("fast");

    });
});

