export enum ScannedStatus {
	SCANNED = 'scanned',
	UNSCANNED = 'unscanned'
}

export enum StockFlow {
	INBOUND = 'inbound',
	OUTBOUND = 'outbound'
}

export enum ScanCapability {
	SCANNABLE = 'scannable',
	UNSCANNABLE = 'unscannable'
}

export enum FinishedGoodsStockAction {
	STOCK_IN = 'A',
	STOCK_OUT = 'B'
}

export enum StockTransactionPurpose {
	STOCK_IN = 'A',
	RECALL = 'C'
}

export enum FinishedGoodsEpcStatus {
	SCANNING = 'scanning',
	IN_STOCK = 'instock',
	SHIPPED = 'shipped',
	RECALLED = 'recalled'
}
