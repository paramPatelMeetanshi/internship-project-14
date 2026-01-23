<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title')</title>

    <!-- Tailwind CDN -->
    <script src="https://cdn.tailwindcss.com"></script>

    @yield('custom_css')

</head>
<body class="bg-gray-100">

    <div class="min-h-screen p-6">
        @yield('content')
    </div>

    @yield('custom_js')
</body>
</html>

