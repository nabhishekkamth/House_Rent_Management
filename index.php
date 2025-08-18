<?php include './include/config.php' ?>

<html>

<head>
    <meta charset="UTF-8">
    <title><?php echo PROJECT_NAME?></title>
    <link href="static/css/bootstrap.min.css" type="text/css" rel="stylesheet">
    <link href="static/css/custom.css" type="text/css" rel="stylesheet">
    <link href="index/css/style.css" type="text/css" rel="stylesheet">
</head>

<body style="background-image: url('static/images/register.jpg');background-repeat: no-repeat;background-size: cover;background-position: center;">
    <nav class="navbar navbar-expand-md navbar-dark py-3" style="background-color: tomato">
        <a class="navbar-brand font-weight-bold" href="#"><?php echo PROJECT_NAME?></a>
        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarsExampleDefault" aria-controls="navbarsExampleDefault" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarsExampleDefault">
            <ul class="navbar-nav ml-auto ">
                                    <li class="nav-item">
                                         <a class="nav-link text-white" href="admin/login.php">Admin</a>
                                        </li>
                <li class="nav-item">
                    <a class="nav-link text-white" href="owner/login.php">Owner</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-white" href="user/login.php">User</a>
                </li>

            </ul>
        </div>
    </nav>


    <div class="container-fluid" style="background-image: url('../static/images/a_home.jpg');background-repeat: no-repeat;background-size: cover;background-position: center;">

        <div class="row justify-content-center mr-5 rounded">

            <div class="col-md-6 mt-5">
                <div class="card bg-dark text-white mr-5">
                    <img src="https://mdbootstrap.com/img/new/slides/017.jpg" class="card-img" alt="..." />
                    <div class="card-img-overlay">

                        <h3 style="font-family: serif;color: #99ffff;"><?php echo PROJECT_NAME?></h3>
                        <span>It is a long established fact that a reader
                            will be distracted by the readable content of a page
                            when looking at its layout.
                            The point of using Lorem Ipsum is that it has a more-or-less normal
                            distribution of letters, It is a long established fact that a reader will be distracted by the readable
                            content of a page when looking at its layout. </span>
                        <div>
                            <a href="./index.php">Read More</a>
                        </div>


                    </div>
                    <div class="card-footer bg-light text-dark">

                        <span>Demo Store .New York United States</span>
                        <p>(+91 8147101369)</p>
                    </div>
                </div>

            </div>




            <div class="col-md-4 mt-5">

                <div class="card ml-5 border-light" style="width: 23rem;">
                    <div class="about-box">

                        <div class="card-body titlepage">
                            <h3>About Us</h3>
                            <span>It is a long established fact that a reader
                                will be distracted by the readable content of a page
                                when looking at its layout.
                                The point of using Lorem Ipsum is that it has a more-or-less normal
                                distribution of letters, It is a long established fact that a reader will be distracted by the readable
                                content of a page when looking at its layout. </span>
                            <div>
                                <a href="./index.php">Read More</a>
                            </div>

                        </div>
                        <div class="card-footer">

                            <span>Demo Store .New York United States</span>
                            <p>(+91 8147101369)</p>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    </div>
    <br><br><br> <br><br><br> <br><br><br>
    <!-- <footer>
        <div id="contact" class="footer">
            <div id="contact" class="footer">
                <div class="container-fluid">
                    <div class="row pdn-top-30">
                        <div class="col-md-12 ">
                            <div class="footer-box">
                                <div class="headinga">
                                  
                                </div>
                                <ul class="location_icon">
                                  
                                </ul>
                                <div class="menu-bottom">
                                    <ul class="link">
                                      

                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="copyright">
                    <div class="container">
                    </div>
                </div>
            </div>
        </div>
    </footer> -->

</body>

</html>