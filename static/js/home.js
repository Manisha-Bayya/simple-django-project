var $DOM = $(document);
$DOM.on('click', '#search_submit', function() 


	$.ajax({
		type: 'get',
		url: '/search?query=' + query,
		success: function(result) {
            console.log(result);
            $('.search_results').append(result)
		}
	});
});

