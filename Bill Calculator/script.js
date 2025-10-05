/*
    Total = Price × Quantity
    Discount (fixed %, e.g., 10%)
    Net Amount = Total − Discount
*/

price = prompt("Enter the price of an item");
quantity = prompt("Enter how many items to sell");
fixed = prompt("Enter the fixed amount");

total = price * quantity;
discount = fixed / 0.1;

netAmount = total - discount;