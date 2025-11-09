<?php
// login.php: معالجة تسجيل الدخول (Backend)

// يجب ضبط رأس الاستجابة لـ JSON
header('Content-Type: application/json');

// بدء الجلسة للحفاظ على حالة تسجيل الدخول (مهم)
session_start();

// التحقق من أن الطلب هو POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // فلترة البيانات
    $username = isset($_POST['username']) ? trim($_POST['username']) : '';
    $password = isset($_POST['password']) ? trim($_POST['password']) : '';
    
    // **ملاحظة:** في بيئة إنتاج حقيقية، يجب استخدام قاعدة بيانات
    // والتحقق من كلمة المرور المشفرة (Hashed Password)
    
    // محاكاة التحقق من بيانات ثابتة
    if ($username === "test" && $password === "123456") {
        
        // تسجيل الدخول بنجاح
        $_SESSION['loggedin'] = true;
        $_SESSION['username'] = $username;
        
        echo json_encode(['success' => true, 'message' => 'مرحباً بك، تم تسجيل الدخول بنجاح!']);
        
    } else {
        // فشل تسجيل الدخول
        echo json_encode(['success' => false, 'message' => 'اسم المستخدم أو كلمة المرور غير صحيحة.']);
    }
    
} else {
    // طريقة طلب غير صالحة
    http_response_code(405); // تعيين رمز الحالة HTTP
    echo json_encode(['success' => false, 'message' => 'طريقة طلب غير مسموح بها.']);
}

?>
