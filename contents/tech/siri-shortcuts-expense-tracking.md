Try a balance check before you record your first expense with Siri. It tells you whether Finrup can find the right account without changing a single number.

## Turn on Siri for the right profile

1. In Finrup, select the profile you want to use. If you keep work and personal purchases separate, start with Personal.
2. Open the profile settings, expand **Siri & Shortcuts** and turn on **Enable Siri Voice Commands**.
3. For a chance to check entries in the app, enable **Review Siri transactions in Finrup**.
4. Find an account you recognize. I’ll use a rupee account called Cash below. Substitute your own account name.

## Check the balance

Say “Hey Siri, check my Cash balance in Finrup.” Compare the answer with Cash in the selected profile. This is the balance you’ve recorded in Finrup. Siri doesn’t contact your bank.

## Record your next purchase

Say “Hey Siri, add expense to Cash in Finrup.” Supply any missing details when prompted. For a Rs 120 cup of tea, use 120 as the amount and choose the category where you track drinks.

Finish any review shown in Finrup. Find the expense in Transactions before repeating the command. If Cash started at Rs 1,000, the new balance should be Rs 880.

## Make a shortcut for a regular purchase

In Shortcuts, create a shortcut with Finrup’s **Add Expense** action. Set the account to Cash and choose your usual category. Set Amount to **Ask Each Time** so you can use it for different prices. Name the shortcut “Tea break” and run it the next time you pay.

“Tea break” is the name you chose. The built-in command “Add expense in Finrup” works without creating that shortcut.

## Five custom shortcuts you can build

The built-in commands work for occasional purchases. A custom shortcut makes sense when you find yourself giving Siri the same answers every morning. Use accounts and categories from the selected profile. The examples below assume the accounts use Nepali rupees.

### 1. Morning coffee at a fixed price

1. Create a shortcut and add Finrup’s **Add Expense** action.
2. Set Account to Cash, Category to Food and Amount to 180.
3. Enter “Morning coffee” in Note and name the shortcut “Log coffee”.
4. After paying, say “Hey Siri, log coffee.” Finish any review your profile requires.

If you sometimes order breakfast too, put **Ask for Input** before Add Expense. Choose a number as the input and ask “How much was breakfast today?” Use that result for Amount. This keeps the account and category fixed while letting you change the price.

### 2. Groceries from different shops

Create “Log groceries” with **Add Expense**. Choose Groceries and set Amount to **Ask Each Time**. If you sometimes pay by card and sometimes in cash, have the shortcut ask for Account too. Add the shop’s name in Note so you can find the purchase when you check your statement.

For a Rs 1,250 supermarket receipt, enter 1250. If a bank-message automation runs for the same card, check Transactions first.

### 3. Fuel for two vehicles

Start with **Choose from Menu**. Add Scooter and Car as choices. In each branch, use **Add Expense** with the Fuel category, ask for the amount and set Note to “Scooter fuel” or “Car fuel”. Name the shortcut “Log fuel”.

Later, use **How Much Did I Spend** with “Scooter fuel this month” to check the scooter separately. Use “Fuel this month” to check both.

### 4. Dinner split among friends

If the restaurant accepts separate payments and everyone pays an equal share, build “My dinner share”.

1. Ask for the bill total as a number.
2. Ask how many people are paying, including you.
3. Use **Calculate** to divide the total by the number of people.
4. Pass the result to Amount in **Add Expense**, choose Dining and check the result before saving.

For Rs 3,600 split four ways, record Rs 900. If you paid the full restaurant bill yourself, record the actual Rs 3,600 payment instead. Otherwise the account will show Rs 2,700 more than you have until your friends repay you.

### 5. Weekly cash allowance

Create “Record cash withdrawal” with Finrup’s **Transfer Money** action. Set From Account to Bank and To Account to Cash. Enter 2,000 if you always withdraw that amount, or ask each time.

Run it after you withdraw the money. The shortcut records movement between your accounts. It doesn’t initiate a bank transfer. When you later spend Rs 180 on coffee, use the coffee shortcut.

## Combining shortcuts into a routine

### At a regular stop

Use a location reminder to prompt you to log groceries when you leave the shop. Keep the expense action manual so a visit to pick up a friend doesn’t create a purchase.

### When one receipt covers two categories

Suppose a Rs 1,500 receipt includes Rs 400 of household supplies. Ask for the total and the household amount. Subtract the second number from the first using Calculate. Use two Add Expense actions for Rs 400 of Household and Rs 1,100 of Groceries, both from the same account. Check that both saved before retrying a shortcut that stopped halfway.

### Before a purchase

Open [Budgets](/tech/budgeting-feature-finrup/) to check how much remains in a category. A Siri balance check answers a different question. You might have Rs 8,000 in Cash and only Rs 500 left in this month’s dining budget.

### At the end of the week

Compare a few shortcut entries with your receipts. Check dates, amounts and accounts. If you changed cards, update the saved account in each shortcut that still points to the old one. Keep the ones you use regularly and give them distinct names.

## Troubleshooting and privacy

- **Siri opens the wrong shortcut.** Run it directly in Shortcuts first. If it works there, try a more distinct name such as “Record scooter fuel”.
- **The amount sounds wrong.** Use a numeric input and check the digits on screen. Keep review enabled for purchases with variable amounts.
- **You keep getting asked the same question.** Open the action and fill in any field that stays the same. Keep variable details such as the total adjustable.
- **You’re in a public place.** Run the shortcut by tapping it and enter the amount on screen. Avoid speaking balances or client details aloud. Check saved account names and notes before sharing a shortcut.

## If the account doesn’t appear

Check the selected profile and its Siri setting. Give similar accounts distinct names such as Work Cash and Personal Cash. If you mention a currency, use the account’s currency. A dollar amount won’t work with a rupee account.

[Try a day of Siri commands, from a cash withdrawal to a spending check](/tech/finrup-siri-workflows/)
