var connection = new Postmonger.Session();
var payload = {};

$(window).ready(function () {
		connection.trigger('ready');
});

connection.on('initActivity', function (data) {
		if (data) payload = data;

		// Restore previously saved message text (if exists)
		var args = payload.arguments.execute.inArguments;
		var text = (args && args.length > 1) ? args[1].messageText : "";

		document.getElementById('msg').value = text;
});

connection.on('clickedNext', function () {
		var text = document.getElementById('msg').value;

		// Save configuration back to Journey Builder
		payload.arguments.execute.inArguments = [
				{ "phoneNumber": "{{Contact.Attribute.MobileNumber}}" },
				{ "messageText": text }
		];

		payload.metaData.isConfigured = true;
		connection.trigger('updateActivity', payload);
});
