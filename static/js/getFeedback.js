function getFeedback(feedId) {
    if (feedId) {

        $.ajax({
            url: "o_action.php",
            type: 'GET',
            data: {
                command: 'getFeedback',
                feed_id: feedId
            },
            success: function (data, textStatus, jqXHR) {
                if (data.success) {

                    var op = data.body;
                    $('#formMoreFeed')[0].reset();
                    $('#feedback').val(op[0].feedback);

                    $('#modalViewFeedback').modal('show');
                } else {
                    alert(data.error);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                alert(errorThrown);
            }
        });
    }
}