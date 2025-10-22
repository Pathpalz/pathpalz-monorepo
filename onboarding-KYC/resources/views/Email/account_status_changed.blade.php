<!DOCTYPE html>
<html>
<head>
    <title>Account Status Update</title>
</head>
<body>
    <p>Dear {{ $user->name }},</p>

    <p>This is to inform you that your account status has been updated to: <strong>{{ ucfirst($status) }}</strong>.</p>

    <p>If you have any questions or believe this was a mistake, please contact support.</p>

    <p>Thank you,<br>The Platform Team</p>
</body>
</html>
