class BiddingUtil {
	constructor() {}
	suggestHigherAmountBid(actualValue: string | number, amount: number) {
		const convertedToNumber = Number(actualValue);
		const totalValue = convertedToNumber + amount;
		return totalValue;
		// increase by 10, 100,
	}
	suggestLowerBid(actualValue: string | number, amount: number) {
    const convertedToNumber = Number(actualValue);
    if(convertedToNumber> amount && (convertedToNumber- amount) >0){
  
    }
		const totalValue = convertedToNumber + amount;
		return totalValue;
		// increase by 10, 100,
	}
}

export default new BiddingUtil();
