<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New Delivery Request</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 20px; }
        .container { background-color: #ffffff; padding: 20px; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .header { font-size: 18px; margin-bottom: 10px; color: #333; }
        .content { font-size: 14px; color: #555; }
        .button { margin-top: 20px; display: inline-block; padding: 10px 15px; background-color: #28a745; color: #fff; text-decoration: none; border-radius: 4px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">Hello {{ $driver->first_name }},</div>
        <div class="content">
            <p>A new delivery request is available in <strong>{{ $driver->city }}</strong>.</p>
            <p><strong>Delivery ID:</strong> {{ $delivery->id }}</p>
            <p><strong>Status:</strong> {{ ucfirst($delivery->status) }}</p>
            <p>Please log in to your dashboard to accept or decline the request.</p>
            <a href="{{ url('/login') }}" class="button">View Delivery Request</a>
        </div>
    </div>
</body>
</html>
