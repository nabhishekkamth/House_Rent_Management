$(function () {

    $('#btnAddFeedback').click(function (evt) {
        evt.preventDefault();


        var room_id = $('#room_id').val();
        var feedback_details = $('#feedback_details').val();



        if (room_id === "--Choose Room--") {
            alert("Please Choose Room");
            return false;
        }

        if (feedback_details === "") {
            alert("Please write feedback details");
            return false;
        }


        $.ajax({

            url: $('#formAddFeedback').prop('action'),
            type: $('#formAddFeedback').prop('method'),
            data: $('#formAddFeedback').serialize(),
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
    });

});