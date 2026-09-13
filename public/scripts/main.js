(function(global) {

	var syncAttribute = 'data-sync',
		$doc = $(document),
		$win = $(window),
		mySkrollr;

	function setPos($col, pos, offset ){
		$col.attr('data-'+Math.round(pos), 'top:'+offset+'px;');
	}

	function getDataAttributes(node) {
		var d = [], 
		re_dataAttr = /^data\-(.+)$/;
		$.each(node.get(0).attributes, function(index, attr) {
			if (re_dataAttr.test(attr.nodeName)) {
				var key = attr.nodeName.match(re_dataAttr)[1];
				d.push('data-'+key);
			}
		});
		return d;
	}

	function setSyncPoints() {
		var $mCol = $doc.find('#left.column'),
			$mSyncs = $mCol.find('['+syncAttribute+']'),
			$columns = $doc.find('.column').not($mCol),
			winOffset = $win.height() / 2;

		$columns.each(function(){
			var $col = $(this),
				oldData = getDataAttributes($col);

			// remove old data markers when doing a resize
			$col.removeData();
			for (var i = oldData.length - 1; i >= 0; i--) {
				$col.removeAttr(oldData[i])
			};
			$col.css('top', '');

			setPos( $col, 0, 0 );
		});
		
		$mSyncs.each(function(){
			var $this = $(this),
				id = $this.attr(syncAttribute),
				mPos = $this.offset().top - winOffset;

			$columns.find('['+syncAttribute+'="'+id+'"]').each(function(){
				var $sync = $(this),
					$col = $sync.closest('.column'),
					pos = $sync.offset().top - winOffset;
				setPos( $col, mPos, mPos - pos );
			});

		});

		mySkrollr.refresh();
		console.log('refreshed');
	}

	$win.load(function(){
		mySkrollr = global.skrollr.init();
		setSyncPoints();
	});

	$win.resize(setSyncPoints);

	// $("html, body").animate({ scrollTop: 1 }, 200);

})(window);