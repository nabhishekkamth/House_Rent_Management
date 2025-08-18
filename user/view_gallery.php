<?php
require_once './home.php';
require_once '../include/header.php';
require_once '../db/db.php';
$con = new DB();

$room_id = $_GET['room_id'];


$sql = "SELECT * FROM gallery AS g JOIN room AS r ON r.room_rid=g.room_id WHERE g.room_id='$room_id'";
$gallery_data = $con->executeSelect($sql);
?>
<html>
    <?php
    require_once './home.php';
    require_once '../include/header.php';
    ?>

    <div style="background-image: url('../static/images/home.jpg');background-repeat: no-repeat;background-size: cover;">

        <br>
        <div class="container" >

            <div class="row justify-content-center ">
                <?php
                if (!empty($gallery_data)) {
                    foreach ($gallery_data as $row) {
                        ?>
                        <div class="col-md-4 mb-3">
                            <div class="card" style="width: 23rem;">
                                <img src="../images/<?php echo "$row[image]" ?> " class="card-img-top" style="height: 50%;" alt="product image" data-toggle="modal" data-target="#galleryModal<?php echo "$row[gallery_rid]" ?>">
                                <div class="card-body align-middle text-center">
                                    <h6><p class="card-text">Room Num: <?php echo "$row[room_num]" ?></p></h6>
                                </div>
                                <!-- Modal -->
                                <div class="modal fade" id="galleryModal<?php echo "$row[gallery_rid]" ?>" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                                    <div class="modal-dialog">
                                        <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title" id="exampleModalLabel"></h5>
                                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
                                        </div>
                                        <div class="modal-body">
                                        <img src="../images/<?php echo "$row[image]" ?> " class="card-img-top" style="height: 80%;" alt="product image">
                                        </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <?php
                    }
                }
                ?>
            </div>
        </div>
    </div>




    <?php
    require_once '../include/footer.php';
    ?>
</html>