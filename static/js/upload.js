$(function () {

    $('#btnAddGallery').click(function (evt) {
        evt.preventDefault();


        var room_number = $('#room_number').val();
        var gallery_image = $('#gallery_image').val();



        if (room_number === "--Select room number--") {
            alert("Please select room number!");
            return false;
        }

        if (gallery_image === "") {
            alert("Please upload photo!");
            return false;
        }

        console.log(new FormData($('#formAddGallery')[0]));


        $.ajax({
            url: $('#formAddGallery').prop('action'),
            type: $('#formAddGallery').prop('method'),
            data: new FormData($('#formAddGallery')[0]),
            contentType: false,
            processData: false,

            success: function (data, textStatus, jqXHR) {
                if (data.success) {
                    alert(data.body);
                    location.reload();
                    window.location = 'view_gallery.php';
                } else {
                    alert(data.error);

                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    });

});

function  delete_gallery(receiving_id) {
    $id = receiving_id;
    const button = document.querySelector('#delete_btn');
//    button.disabled = true;

    if (!confirm("Are you sure?")) {
        return false;
    }
    $.ajax({
        url: "o_action.php",
        type: "post",
        dataType: 'json',
        data: {"gallery_id": $id, "command": "deleteGallery"},

        success: function (data, textStatus, jqXHR) {

            if (data.success) {
                alert(data.body);
                location.reload();
            } else {
                alert(data.error);
            }

        },

        error: function (jqXHR, textStatus, errorThrown) {
            alert(errorThrown);
        }
    }
    );
}