<?php
// product detail page simple wrapper; actual data loaded via JS from api/product.php?id=#
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;
if ($id<=0) {
    header('Location: index.php');
    exit;
}
?>
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>تفاصيل المنتج - متجر هداية</title>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <header class="site-header">
    <h1>متجر هداية</h1>
    <a class="cart-link" href="cart.php">سلة التسوق (<span id="cart-count">0</span>)</a>
  </header>

  <main>
    <div class="product-detail" id="productDetail">
      <!-- loaded by JS -->
    </div>
  </main>

  <script>
    const productId = <?php echo $id; ?>;
  </script>
  <script src="assets/js/main.js"></script>
</body>
</html>
