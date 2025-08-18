function payment(bookingId) {
    $booking_id = bookingId;
    const button = document.querySelector('#pay_btn');
//    button.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;
    }

    $.ajax({
        url: "u_action.php",
        type: "post",
        dataType: 'json',
        data: {"booking_id": $booking_id, "command": "payment"},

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


$(function () {

    $('#btnConfirmProductOrder').click(function (evt) {
        evt.preventDefault();

        var payment_type = $('#payment_type').val();

        if (payment_type === "--Choose Payment Type--") {
            alert("Please choose payment type!");
            return false;
        }

        $.ajax({
            url: $('#formProductOrder').prop('action'),
            type: $('#formProductOrder').prop('method'),
            data: $('#formProductOrder').serialize(),
            success: function (data, textStatus, jqXHR) {
                if (data.success) {
                    if (data.body[0] === "upi") {
//                        const product_id = data.body[1];
//                        $('#product_id').val(product_id);

                        $('#payment_type').addClass('d-none');
                        $('#btnConfirmProductOrder').addClass('d-none');
                        $('#btnPay').removeClass('d-none');

                    } else if (data.body[0] === "cod") {
                        $("#btnConfirmProductOrder").attr('disabled', 'disabled');
                        $('#formProductOrder')[0].reset();
                        preventBack();

                        location.reload();
                        window.location = 'my_booking.php';
                    }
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



function pay_product() {
    $book_id = $("#booking_id").val();


    $.ajax({
        url: "u_action.php",
        type: "post",
        dataType: 'json',
        data: {"book_rid": $book_id, "command": "payment"},
        success: function (data, textStatus, jqXHR) {

            if (data.success) {
                alert(data.body);
                $('#formProductOrder')[0].reset();
                location.reload();
                window.location = 'my_booking.php';
            } else {
                alert(data.error);
            }

        },
        error: function (jqXHR, textStatus, errorThrown) {
            alert(errorThrown);
        }
    });
}
function preventBack() {
    window.history.forward();
}
setTimeout("preventBack()", 0);
window.onunload = function () {
    null
};