import { useState } from "react";
import { ethers } from "ethers";

const contractAddress = "0xE6711cC5eD7f9E3D9aC85ae17168fa9d386145b2";

const abi = [
  "function donate() payable",
  "function getTotal() view returns (uint256)"
];

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [amount, setAmount] = useState("");
  const [total, setTotal] = useState("");

  // Connect wallet
  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not found!");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();

      const contractInstance = new ethers.Contract(
        contractAddress,
        abi,
        signer
      );

      setAccount(accounts[0]);
      setContract(contractInstance);
    } catch (error) {
      console.error(error);
      alert("Failed to connect wallet");
    }
  }

  // Donate ETH
  async function donate() {
    if (!contract) return;

    if (!amount || Number(amount) <= 0) {
      alert("Enter valid ETH amount");
      return;
    }

    try {
      const tx = await contract.donate({
        value: ethers.parseEther(amount)
      });

      await tx.wait();

      alert("Donation successful!");
      setAmount("");
      getTotal();
    } catch (error) {
      console.error(error);
      alert("Transaction failed");
    }
  }

  // Get total donation
  async function getTotal() {
    if (!contract) return;

    try {
      const result = await contract.getTotal();
      setTotal(ethers.formatEther(result));
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      {/* Title */}
      <h1>Donation Tracker 💰</h1>

      {/* Connect Wallet */}
      <button onClick={connectWallet}>
        {account ? "Wallet Connected" : "Connect Wallet"}
      </button>

      {account && (
        <p>
          <b>Account:</b><br />
          {account}
        </p>
      )}

      <hr />

      {/* Donate */}
      <h3>Donate ETH</h3>

      <input
        type="number"
        placeholder="Amount in ETH"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={donate} style={{ marginLeft: 10 }}>
        Donate
      </button>

      <hr />

      {/* Total */}
      <button onClick={getTotal}>
        Get Total Donation
      </button>

      {total && (
        <p>
          <b>Total Donation:</b> {total} ETH
        </p>
      )}

      {/* GitHub Link */}
      <hr />

      <p style={{ marginTop: 20 }}>
        🔗 GitHub:{" "}
        <a
          href="https://github.com/Handarudarma"
          target="_blank"
          rel="noreferrer"
        >
          https://github.com/Handarudarma
        </a>
      </p>

      {/* Footer */}
      <footer
        style={{
          marginTop: 40,
          textAlign: "center",
          fontSize: 12,
          color: "gray"
        }}
      >
        © 2026 Donation Tracker by Han — Built on Ethereum Sepolia
      </footer>
    </div>
  );
}

export default App;