<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

</head>

<body>

    <input type="text" id="nickname" />

    <button onclick="showName()">
        Show
    </button>

    <script>
        function showName() {
            let username = document.getElementById("nickname").value;
            alert(username);
        }
    </script>

</body>

</html>