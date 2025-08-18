function updateBookingStatus(booking_id, state, room_id) {
    $id = booking_id;
    $status = state;
    $roomId = room_id;
    const select = document.querySelector('#state');
    select.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;

    }
    $.ajax({
        url: "o_action.php",
        type: "post",
        dataType: 'json',
        data: {"booking_id": $id, "status": $status, "room_id": $roomId, "command": "updateBookingStatus"},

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
    });



}