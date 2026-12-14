// // SPDX-License-Identifier: MIT
// pragma solidity ^0.8.15;

// import '@openzeppelin/contracts-upgradeable/token/ERC20/IERC20Upgradeable.sol';
// import '@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol';
// import './interface/IProofOfFunds.sol';
// import '../main-collection/interface/ILilFarmBoy.sol';

// contract ProofOfFund is IProofOfFunds, OwnableUpgradeable {
//   System public pof;
//   Signers public pendingSigner;

//   mapping(address => Signers) public signerData;
//   mapping(Tokens => address) public tokenData;
//   mapping(uint256 => WithdrawTransaction) public withdrawTransactionData;
//   mapping(uint256 => SignerTransaction) public signerTransactionData;
//   mapping(Roles => address) public approvedWallets;

//   address[] public signersAddress;

//   /**
//    * Events
//    */
//   // Funds events
//   event fundsDeposited(address depositor, Tokens token, uint256 amount, string reason);
//   event fundsRequested(address requestor, string name, Roles role, uint256 amount);
//   event fundsWithdrawn(address receiver, uint256 amount);
//   event signFundsRequest(address signer, bool isApproved);

//   //Signer events
//   event signRequest(address signer, string name, string kyc);
//   event signerAdded(address signer, string name, string kyc);
//   event signSignerRequest(address signer, bool isApproved);

//   /**
//    * Modifiers
//    */
//   modifier onlySigners() {
//     require(signerData[msg.sender].allowed, 'POF :: You are not valid signer');
//     _;
//   }

//   modifier onlyAcceptedTransaction(Transactions _transaction) {
//     uint256 currWithdrawTransaction = pof.currWithdrawTransaction;
//     uint256 currSignerTransaction = pof.currSignerTransaction;

//     if(_transaction == Transactions.WITHDRAW) {
//       require(withdrawTransactionData[currWithdrawTransaction].acceptList.length > (pof.noOfSigners - withdrawTransactionData[currWithdrawTransaction].acceptList.length), 'POF :: Not enough signers that accepted');
//     }
//     else {
//       require(signerTransactionData[currSignerTransaction].acceptList.length > (pof.noOfSigners - signerTransactionData[currSignerTransaction].acceptList.length), 'POF :: Not enough signers that accepted');
//     }
//     _;
//   }

//   modifier onlyDeclinedTransaction(Transactions _transaction) {
//     uint256 currWithdrawTransaction = pof.currWithdrawTransaction;
//     uint256 currSignerTransaction = pof.currSignerTransaction;

//     if(_transaction == Transactions.WITHDRAW) {
//       require(
//         withdrawTransactionData[currWithdrawTransaction].declineList.length > (pof.noOfSigners - withdrawTransactionData[currWithdrawTransaction].declineList.length) ||
//         block.timestamp > (withdrawTransactionData[currWithdrawTransaction].timeCreated + pof.timeToSign),
//         'POF :: Not enough signers that declined'
//       );
//     }
//     else {
//       require(
//         signerTransactionData[currSignerTransaction].declineList.length > (pof.noOfSigners - signerTransactionData[currSignerTransaction].declineList.length) ||
//         block.timestamp > (signerTransactionData[currSignerTransaction].timeCreated + pof.timeToSign),
//         'POF :: Not enough signers that declined'
//       );
//     }
//     _;
//   }

//   /**
//    * Initialize
//    */
//   function initialize(
//     address[] memory _signers, 
//     string[] memory _name, 
//     string[] memory _kyc,
//     uint256 _timeToSign
//     ) external initializer {
//     __Ownable_init();

//     for(uint256 index = 0; index < _signers.length; index++) {
//       signerData[_signers[index]].walletAddress = _signers[index];
//       signerData[_signers[index]].allowed = true;
//       signerData[_signers[index]].name = _name[index];
//       signerData[_signers[index]].kyc = _kyc[index];
//       signersAddress.push(_signers[index]);

//       pof.noOfSigners++;
//     }

//     pendingSigner.allowed = true;
//     pof.timeToSign = _timeToSign;
//   }

//   /**
//    * Deposit && Withdraw Functions
//    */

//   // Sign
//   function addPendingSigner(
//     address _walletAddress,
//     string memory _name,
//     string memory _kyc
//   ) external onlyOwner {
//     require(!signerTransactionData[pof.currSignerTransaction].active, 'POF :: There is still a pending signer to be approved.');
//     pof.currSignerTransaction++;

//     signerTransactionData[pof.currSignerTransaction].signerAddress = _walletAddress;
//     signerTransactionData[pof.currSignerTransaction].name = _name;
//     signerTransactionData[pof.currSignerTransaction].kyc = _kyc;
//     signerTransactionData[pof.currSignerTransaction].timeCreated = block.timestamp;
//     signerTransactionData[pof.currSignerTransaction].active = true;
//   }

//   function cancelPendingSigner() external onlySigners onlyDeclinedTransaction(Transactions.SIGNER) {
//      signerTransactionData[pof.currSignerTransaction].active = true;
//      emit signSignerRequest(signerTransactionData[pof.currSignerTransaction]signerAddress, signerTransactionData[pof.currSignerTransaction].name, signerTransactionData[pof.currSignerTransaction].kyc);
//   }

//   function addSigner() external onlyOwner onlyAcceptedTransaction(Transactions.SIGNER){
//     uint256 currTransaction = pof.currSignerTransaction;

//     signerData[signerTransactionData[currTransaction].signerAddress] = pendingSigner;
//     signersAddress.push(signerTransactionData[currTransaction].signerAddress);
//     pof.noOfSigners++;

//     emit signerAdded(signerTransactionData[currTransaction].signerAddress, signerTransactionData[currTransaction].name, signerTransactionData[currTransaction].kyc);
//   }

//   function declineSigner() external onlyOwner onlyDeclinedTransaction(Transactions.SIGNER){
//     pendingSigner.allowed = true;
//     signerTransactionData[pof.currSignerTransaction].declineList.push(msg.sender);
//     emit signSignerRequest(msg.sender, false);
//   }

//   function acceptSigner() external onlyOwner onlyAcceptedTransaction(Transactions.SIGNER){
//     pendingSigner.allowed = true;
//     signerTransactionData[pof.currSignerTransaction].acceptList.push(msg.sender);
//     emit signSignerRequest(msg.sender, false);
//   }

//   // Deposit
//   function depositNativeFund(string memory _reason) external payable {
//     emit fundsDeposited(
//       msg.sender,
//       Tokens.ETH, 
//       msg.value,
//       _reason
//       );
//   }

//   function depositFund(Tokens _token, uint256 _amount, string memory _reason) external {
//     IERC20Upgradeable token = IERC20Upgradeable(tokenData[_token]);
//     token.transferFrom(msg.sender, address(this), _amount);
//     emit fundsDeposited(
//       msg.sender,
//       _token, 
//       _amount,
//       _reason
//       );
//   }

//   // Withdraw
//   function requestFund(
//     Tokens _token, 
//     uint256 _amount,
//     Roles _receiver,
//     string memory _reason
//     ) external onlySigners {
//     require(!withdrawTransactionData[pof.currWithdrawTransaction].active, 'LFB :: A transaction is still active, cannot create another transaction.');
//     pof.currWithdrawTransaction++;

//     withdrawTransactionData[pof.currWithdrawTransaction].amount = _amount;
//     withdrawTransactionData[pof.currWithdrawTransaction].token = _token;
//     withdrawTransactionData[pof.currWithdrawTransaction].active = true;
//     withdrawTransactionData[pof.currWithdrawTransaction].receiver = _receiver;
//   }

//   function withdrawFund() external onlySigners onlyAcceptedTransaction(Transactions.WITHDRAW){
//     uint256 currTransaction = pof.currWithdrawTransaction;

//     withdrawTransactionData[currTransaction].active = false;

//     if(withdrawTransactionData[currTransaction].token == Tokens.ETH){
//       payable(approvedWallets[withdrawTransactionData[currTransaction].receiver]).transfer(withdrawTransactionData[currTransaction].amount);
//       emit fundsWithdrawn(approvedWallets[withdrawTransactionData[currTransaction].receiver], withdrawTransactionData[currTransaction].amount);
//       return;
//     }

//     IERC20Upgradeable token = IERC20Upgradeable(tokenData[Tokens.USDT]);
//     token.transfer(approvedWallets[withdrawTransactionData[currTransaction].receiver], withdrawTransactionData[currTransaction].amount);

//     emit fundsWithdrawn(approvedWallets[withdrawTransactionData[currTransaction].receiver], withdrawTransactionData[currTransaction].amount);
//   }

//   function declineFundRequest() external onlySigners onlyDeclinedTransaction(Transactions.WITHDRAW){
//     withdrawTransactionData[pof.currWithdrawTransaction].active = false;
//   }

//   /**
//    * Admin functions
//    */

//   function setTokenData(Tokens _token, address _tokenAddress) external onlyOwner {
//     tokenData[_token] = _tokenAddress;
//   }

//   /**
//    * View Functions
//    */

//   function getBatchWithdrawTransaction(uint256 _length) external view returns(WithdrawTransaction[] memory){
//     WithdrawTransaction[] memory transactions = new WithdrawTransaction[](_length);
//     uint256 totalTransactions = pof.currWithdrawTransaction;

//     if(totalTransactions == 0) return transactions;

//     if(totalTransactions == _length || totalTransactions < _length) {
//       for(uint256 index = 0; index < _length; index++){
//         transactions[index] = withdrawTransactionData[index];
//       }
//       return transactions;
//     }

//     for(uint256 index = 0; index < _length; index++) {
//       totalTransactions--;
//       transactions[index] = withdrawTransactionData[totalTransactions];
//     }

//     return transactions; 
//   }

//   function getBatchSignerTransaction(uint256 _length) external view returns(SignerTransaction[] memory){
//     SignerTransaction[] memory transactions = new SignerTransaction[](_length);
//     uint256 totalTransactions = pof.currWithdrawTransaction;

//     if(totalTransactions == 0) return transactions;

//     if(totalTransactions == _length || totalTransactions < _length) {
//       for(uint256 index = 0; index < _length; index++){
//         transactions[index] = signerTransactionData[index];
//       }
//       return transactions;
//     }

//     for(uint256 index = 0; index < _length; index++) {
//       totalTransactions--;
//       transactions[index] = signerTransactionData[totalTransactions];
//     }

//     return transactions; 
//   }
// }
