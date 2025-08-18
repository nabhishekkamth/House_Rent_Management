function enable_user(id) {
    $id = id;
    const button = document.querySelector('#btn_enable');
//    button.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;
    }

    $.ajax({
        url: "action.php",
        type: "post",
        dataType: 'json',
        data: {"id": $id, "command": "enableUser"},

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

function disable_user(id) {
    $id = id;
    const button = document.querySelector('#btn_disable');
//    button.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;
    }

    $.ajax({
        url: "action.php",
        type: "post",
        dataType: 'json',
        data: {"id": $id, "command": "disableUser"},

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