<!DOCTYPE html>
<html lang="<?php echo e(str_replace('_', '-', app()->getLocale())); ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>App</title>
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto&family=Roboto:wght@300;400&display=swap"
          rel="stylesheet">

</head>
<body class="antialiased">

<div id="app"></div>


<?php echo app('Illuminate\Foundation\Vite')(['resources/js/app.js']); ?>


</body>

</html>
<?php /**PATH /var/www/html/resources/views/welcome.blade.php ENDPATH**/ ?>