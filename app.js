const connectBtn = document.getElementById("connectBtn");
const walletAddress = document.getElementById("walletAddress");
const countValue = document.getElementById("countValue");
const statusText = document.getElementById("status");

const getCountBtn = document.getElementById("getCountBtn");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

let provider;
let signer;
let contract;

// 1. Paste your deployed contract address here
const contractAddress = "0xA7dfeF64775e5c0a33630c1A5102850b5Bd3A011";

// 2. Paste your ABI here from Remix
const abi = [
	{
		"inputs": [],
		"name": "decrement",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "increment",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "reset",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "count",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

// Connect wallet
async function connectWallet() {
  try {
    if (!window.ethereum) {
      alert("MetaMask is not installed. Please install MetaMask.");
      return;
    }

    // Request account access
    await window.ethereum.request({ method: "eth_requestAccounts" });

    // Create provider and signer
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();

    const userAddress = await signer.getAddress();
    walletAddress.textContent = `Connected: ${userAddress}`;

    // Create contract instance
    contract = new ethers.Contract(contractAddress, abi, signer);

    statusText.textContent = "Wallet connected successfully.";

    // Load count immediately
    await getCount();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Failed to connect wallet.";
  }
}

// Read count
async function getCount() {
  try {
    if (!contract) {
      statusText.textContent = "Please connect wallet first.";
      return;
    }

    const count = await contract.getCount();
    countValue.textContent = count.toString();
    statusText.textContent = "Count fetched successfully.";
  } catch (error) {
    console.error(error);
    statusText.textContent = "Failed to fetch count.";
  }
}

// Increment
async function incrementCount() {
  try {
    if (!contract) {
      statusText.textContent = "Please connect wallet first.";
      return;
    }

    statusText.textContent = "Sending increment transaction...";
    const tx = await contract.increment();
    await tx.wait();

    statusText.textContent = "Increment successful.";
    await getCount();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Increment failed.";
  }
}

// Decrement
async function decrementCount() {
  try {
    if (!contract) {
      statusText.textContent = "Please connect wallet first.";
      return;
    }

    statusText.textContent = "Sending decrement transaction...";
    const tx = await contract.decrement();
    await tx.wait();

    statusText.textContent = "Decrement successful.";
    await getCount();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Decrement failed.";
  }
}

// Reset
async function resetCount() {
  try {
    if (!contract) {
      statusText.textContent = "Please connect wallet first.";
      return;
    }

    statusText.textContent = "Sending reset transaction...";
    const tx = await contract.reset();
    await tx.wait();

    statusText.textContent = "Reset successful.";
    await getCount();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Reset failed.";
  }
}

// Event listeners
connectBtn.addEventListener("click", connectWallet);
getCountBtn.addEventListener("click", getCount);
incrementBtn.addEventListener("click", incrementCount);
decrementBtn.addEventListener("click", decrementCount);
resetBtn.addEventListener("click", resetCount);