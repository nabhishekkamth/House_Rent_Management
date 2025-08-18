$(function () {

    $('#btnAddRoom').click(function (evt) {
        evt.preventDefault();

        var room_name = $('#room_name').val();
        var room_num = $('#room_num').val();
        var room_type = $('#room_type').val();
        var room_location = $('#room_location').val();
        var room_desc = $('#room_desc').val();
        var room_address = $('#room_address').val();
        var room_price = $('#room_price').val();
        var room_image = $('#room_image').val();

        if (room_name === "") {
            alert("Please enter home name!");
            return false;
        }

        if (room_num === "") {
            alert("Please enter home number!");
            return false;
        }

        if (room_type === "") {
            alert("Please enter home type!");
            return false;
        }

        if (room_location === "") {
            alert("Please enter home location!");
            return false;
        }

        if (room_desc === "") {
            alert("Please enter description field!");
            return false;
        }
        if (room_address === "") {
            alert("Please enter address field!");
            return false;
        }


        if (room_price === "") {
            alert("Please enter price details");
            return false;
        }
        if (room_image === "") {
            alert("Please upload photo");
            return false;
        }
        $.ajax({

            url: $('#formAddRoom').prop('action'),
            type: $('#formAddRoom').prop('method'),
            data: new FormData($('#formAddRoom')[0]),
            contentType: false,
            processData: false,
            success: function (data, textStatus, jqXHR) {
                if (data.success) {
                    alert(data.body);
                    location.reload();
                    window.location = 'view_room.php';
                } else {
                    alert(data.error);

                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    });

    $('#btnUpdateRoom').click(function (evt) {
        evt.preventDefault();

        var rm_num = $('#rm_num').val();
        var rm_type = $('#rm_type').val();
        var rm_desc = $('#rm_desc').val();
        var rm_address = $('#rm_address').val();
        var rm_price = $('#rm_price').val();

        if (rm_num === "") {
            alert("Please enter room number!");
            return false;
        }
        if (rm_type === "") {
            alert("Please enter room type!");
            return false;
        }

        if (rm_desc === "") {
            alert("Please enter description field!");
            return false;
        }
        if (rm_address === "") {
            alert("Please enter address field!");
            return false;
        }
        if (rm_price === "") {
            alert("Please enter price details");
            return false;
        }

        $.ajax({
            url: $('#formUpdateRoom').prop('action'),
            type: $('#formUpdateRoom').prop('method'),
            data: $('#formUpdateRoom').serialize(),
            success: function (data, textStatus, jqXHR) {
                if (data.success) {
                    alert(data.body);
                    location.reload();
                    window.location = 'view_room.php';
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

function    delete_room(receiving_id) {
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
        data: {"room_id": $id, "command": "deleteRoom"},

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

function  vacate_booking(booking_id, room_id) {
    $booking_id = booking_id;
    $room_id = room_id;
    const button = document.querySelector('#btn_vacate');
//    button.disabled = true;

    if (!confirm("Are you sure?")) {
        return false;
    }
    $.ajax({
        url: "o_action.php",
        type: "post",
        dataType: 'json',
        data: {"booking_id": $booking_id, "room_id": $room_id, "command": "vacateRoom"},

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
