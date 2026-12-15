A vegetable shop sends you home with groceries. Your bank sends you a message for Rs 610. A week later you’re looking at a statement, trying to remember what the Rs 610 bought. Here’s how I’d capture it while the details are fresh.

## Put a reminder on the Home Screen

Add a Finrup widget to your Home Screen and choose one with an expense button. Tap it after a cash purchase to open the entry form. If your hands are full, [set up Siri for the selected profile](/tech/siri-shortcuts-expense-tracking/) and say “Add expense in Finrup.”

![Finrup widget selection](/img/posts/tech/finrup/Finrup-App-Widgets.jpg)

## Use recurring entries for predictable bills

For a monthly internet bill, set up a recurring expense with the usual amount, account and due date. When the message arrives, check whether the scheduled entry already exists before recording the payment again.

## Turn a bank message into an expense

Here’s a fictional message to test with the 3.0 workflow.

> Your account ending 2901 has been debited by NPR 610.00. Remarks: vegetables. Available balance NPR 8,420.

On an iPhone with iOS 26 or later, select your profile and enable Siri voice commands in Finrup. For Apple Intelligence parsing, use a supported device with Apple Intelligence available.

1. In Shortcuts, create a shortcut using Finrup’s **Open Finrup Assistant** action. Put the sample text in **Message**.
2. Choose the **Default Account** and **Default Category**. Leave **Add Without Confirmation** off.
3. Run the shortcut. Look for an expense of NPR 610 from the right account. NPR 8,420 is the balance. Cancel the test so the sample stays out of your records.
4. For real alerts, create a Message automation in Shortcuts. Filter by your bank’s sender and a phrase specific to debits. Use the same Finrup action and pass the incoming message text into **Message** using Shortcut Input.
5. Review the first few results. If the bank sends two alerts per purchase, narrow the filter to one of them.

If you prefer to keep bank messages out of Shortcuts, [record purchases using a receipt or manual entry](/tech/finrup-expense-tracking-guide/).
