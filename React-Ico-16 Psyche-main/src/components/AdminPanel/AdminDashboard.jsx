import axios from "axios";
import { Users, Receipt, CheckCircle, XCircle, Lock, Gift } from "lucide-react";
import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { readContract } from '@wagmi/core';
import { config } from "../../main";
import { ICO } from "../../Utils/Configs";
import { getTokenSymbol } from "../../Utils/tokenUtils";

export default function AdminDashboard() {
  const [statss, setStatss] = React.useState([]);
  const [transactions, settransactions] = React.useState([]);
  const [tokenSymbol, setTokenSymbol] = useState("ST");
  const [settings, setSettings] = useState({});
  useEffect(() => {
    const fetchStats = async () => {
      await axios.get(`${ICO.SERVER_URL}/api/admin/dashboard`).then((res) => {
        if (res.data.status) {
          setStatss(res.data.stats);
        }
        settransactions(res.data.lastTransactions)

      });
    };

    const fetchSettings = async () => {
      try {
        const settingsRes = await axios.get(`${ICO.SERVER_URL}/api/admin/settings`);
        if (settingsRes.data && settingsRes.data.status === true) {
          setSettings(settingsRes.data.data);
          // Use token symbol from database settings
          setTokenSymbol(settingsRes.data.data?.token_symbol || "ST");
        }
      } catch (err) {
        console.error("Error fetching settings:", err);
        // Fallback to ST if settings fail
        setTokenSymbol("ST");
      }
    };

    fetchStats();
    fetchSettings();
    fetchTokenData();

    const interval = setInterval(fetchTokenData, 10000);
    const settingsInterval = setInterval(fetchSettings, 10000);
    return () => {
      clearInterval(interval);
      clearInterval(settingsInterval);
    };
  }, []);

  const [lockedTokens, setLockedTokens] = useState("0.00");
  const [referralTokens, setReferralTokens] = useState("0.00");
  const [stakingTokens, setStakingTokens] = useState("0.00");
  const [lockedTokensRaw, setLockedTokensRaw] = useState("0");
  const [totalSupply, setTotalSupply] = useState("0");
  const [initialICOSupply, setInitialICOSupply] = useState(10000); // Initial tokens sent to ICO contract

  // Contract addresses
  const tokenContractAddress = ICO.TOKEN_CONTRACT;
  const referralContractAddress = ICO.REFERRAL_CONTRACT;
  const stakingContractAddress = ICO.STAKING_CONTRACT;
  const icoContractAddress = ICO.ICO_CONTRACT;
  const owner = ICO.OWNER_WALLET;
  const tokenDecimals = ICO.TOKEN_DECIMALS ?? 18;

  const tokenAbi = [
    "function balanceOf(address) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function totalSupply() view returns (uint256)",
  ];

  // Add immediate test call
  React.useEffect(() => {
    const testContractBalance = async () => {
      try {
        const publicProvider = new ethers.providers.JsonRpcProvider("https://data-seed-prebsc-1-s1.binance.org:8545");
        const tokenContract = new ethers.Contract(tokenContractAddress, tokenAbi, publicProvider);

        const [balance, totalSupply] = await Promise.all([
          tokenContract.balanceOf(icoContractAddress),
          tokenContract.totalSupply()
        ]);

        setLockedTokens(ethers.utils.formatUnits(balance, tokenDecimals));
        setLockedTokensRaw(balance.toString());
        setTotalSupply(totalSupply.toString());

        console.log("Contract totalSupply:", totalSupply.toString());
        console.log("Formatted totalSupply:", ethers.utils.formatUnits(totalSupply, tokenDecimals));
      } catch (error) {
        console.error("Immediate test error:", error);
      }
    };

    testContractBalance();
  }, [tokenContractAddress, icoContractAddress]);

  const format = (val, decimals = tokenDecimals) => {
    try {
      const formatted = ethers.utils.formatUnits(val || 0, decimals);
      return Number(formatted).toFixed(2);
    } catch (err) {
      console.error("Format error:", err);
      return "0.00";
    }
  };
  const fetchTokenData = async () => {
    try {
      // Check if config is available
      if (!config) {
        console.error("Wagmi config not available");
        return;
      }

      // Check if wallet is connected and on correct network
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const provider = new ethers.providers.Web3Provider(window.ethereum);
          const network = await provider.getNetwork();

          if (network.chainId !== 97) {
            console.warn("Not on BSC Testnet! Current chain ID:", network.chainId);
          }
        } catch (networkErr) {
          console.error("Network check error:", networkErr);
        }
      } else {
        console.warn("MetaMask not available, using public RPC");

        // Fallback: Use public RPC for contract calls (this should work correctly)
        try {
          const publicProvider = new ethers.providers.JsonRpcProvider("https://data-seed-prebsc-1-s1.binance.org:8545");
          const tokenContract = new ethers.Contract(tokenContractAddress, tokenAbi, publicProvider);

          const [icoBalance, referralBalance, stakedBalance, totalSupply] = await Promise.all([
            tokenContract.balanceOf(icoContractAddress).catch(err => {
              console.error("ICO balance error:", err);
              return 0;
            }),
            tokenContract.balanceOf(referralContractAddress).catch(err => {
              console.error("Referral balance error:", err);
              return 0;
            }),
            tokenContract.balanceOf(stakingContractAddress).catch(err => {
              console.error("Staking balance error:", err);
              return 0;
            }),
            tokenContract.totalSupply().catch(err => {
              console.error("Total supply error:", err);
              return 0;
            }),
          ]);

          const formattedLocked = Number(ethers.utils.formatUnits(icoBalance, tokenDecimals)).toFixed(2);
          setLockedTokens(formattedLocked);
          setLockedTokensRaw(icoBalance?.toString() || "0");
          setReferralTokens(Number(ethers.utils.formatUnits(referralBalance, tokenDecimals)).toFixed(2));
          setStakingTokens(Number(ethers.utils.formatUnits(stakedBalance, tokenDecimals)).toFixed(2));
          setTotalSupply(totalSupply?.toString() || "0");

          return; // Exit early since we used fallback
        } catch (fallbackErr) {
          console.error("Fallback RPC error:", fallbackErr);
        }
      }

      const [icoTokens, referralTokens, stakedTokens, totalTokenSupply] = await Promise.all([
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [icoContractAddress],
        }).catch((err) => {
          console.error("ICO contract balance error:", err);
          return 0;
        }),
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [referralContractAddress],
        }).catch((err) => {
          console.error("Referral contract balance error:", err);
          return 0;
        }),
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "balanceOf",
          args: [stakingContractAddress],
        }).catch((err) => {
          console.error("Staking contract balance error:", err);
          return 0;
        }),
        await readContract(config, {
          address: tokenContractAddress,
          abi: tokenAbi,
          functionName: "totalSupply",
        }).catch((err) => {
          console.error("Total supply error:", err);
          return 0;
        }),
      ]);

      // Only update if we got valid values (not from wagmi readContract which might be failing)
      if (icoTokens && icoTokens !== 0) {
        const formattedLocked = Number(ethers.utils.formatUnits(icoTokens, tokenDecimals)).toFixed(2);
        setLockedTokens(formattedLocked);
        setLockedTokensRaw(icoTokens?.toString() || "0");
      }

      if (referralTokens && referralTokens !== 0) {
        setReferralTokens(Number(ethers.utils.formatUnits(referralTokens, tokenDecimals)).toFixed(2));
      }

      if (stakedTokens && stakedTokens !== 0) {
        setStakingTokens(Number(ethers.utils.formatUnits(stakedTokens, tokenDecimals)).toFixed(2));
      }

      if (totalTokenSupply && totalTokenSupply !== 0) {
        setTotalSupply(totalTokenSupply?.toString() || "0");
      }
    } catch (err) {
      console.error("Error fetching contract data:", err);
      setLockedTokens("0.00");
      setLockedTokensRaw("0");
      setReferralTokens("0.00");
      setStakingTokens("0.00");
    }
  };
  const stats = [
    {
      title: "Number of Users",
      value: statss.total_users ? parseInt(statss.total_users).toLocaleString() : "0",
      icon: <Users size={20} />,
      color: "bg-blue-500"
    },
    {
      title: "Total Transactions",
      value: statss.total_transactions ? parseInt(statss.total_transactions).toLocaleString() : "0",
      icon: <Receipt size={20} />,
      color: "bg-indigo-500"
    },
    {
      title: "Success Transaction",
      value: statss.successful_transactions ? parseInt(statss.successful_transactions).toLocaleString() : "0",
      icon: <CheckCircle size={20} />,
      color: "bg-green-500"
    },
    {
      title: "Failed Transaction",
      value: statss.failed_transactions ? parseInt(statss.failed_transactions).toLocaleString() : "0",
      icon: <XCircle size={20} />,
      color: "bg-red-500"
    },
    {
      title: `Locked Tokens in ICO Contract`,
      value: `${parseFloat(lockedTokens || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${tokenSymbol}`,
      icon: <Lock size={20} />,
      color: "bg-purple-500"
    },
    // { 
    //   title: "Claim Contract Balance", 
    //   value: `${parseFloat(referralTokens || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${tokenSymbol}`, 
    //   icon: <Gift size={20} />, 
    //   color: "bg-pink-500" 
    // },
    // { 
    //   title: "Locked Tokens in Staking Contract", 
    //   value: `${parseFloat(stakingTokens || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${tokenSymbol}`, 
    //   icon: <Lock size={20} />, 
    //   color: "bg-yellow-500" 
    // },
  ];


  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-[#000]">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition-all duration-200 min-h-[120px]"
          >
            <div className={`${item.color} p-3 rounded-lg text-white flex-shrink-0`}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-500 text-sm mb-1 truncate">{item.title}</p>
              <p className="text-xl font-bold text-gray-900 break-words">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Token Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-md rounded-xl p-6">
          <p className="text-gray-500 text-sm">Sale in Live</p>
          <p className="text-2xl font-bold text-indigo-600">{tokenSymbol}-Presale</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6">
          <p className="text-gray-500 text-sm">Total Supply (Token Contract)</p>
          <p className="text-2xl font-bold text-indigo-600">{parseFloat(ethers.utils.formatUnits(totalSupply || 0, tokenDecimals)).toLocaleString('en-US', { useGrouping: false })} {tokenSymbol}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 col-span-1 lg:col-span-1">
          <p className="text-gray-500 text-sm mb-2">Tokens Remaining</p>
          <p className="text-2xl font-bold text-indigo-600 mb-2">
            {new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
              parseFloat(ethers.utils.formatUnits(lockedTokensRaw || 0, tokenDecimals))
            )} {tokenSymbol}
          </p>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-3 rounded-lg overflow-hidden">
            <div
              className="bg-indigo-500 h-3 transition-all duration-500"
              style={{
                width: `${Math.min(
                  (parseFloat(ethers.utils.formatUnits(lockedTokensRaw || 0, tokenDecimals)) / parseFloat(initialICOSupply || 1)) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-gray-900 text-gray-100 shadow-lg rounded-2xl p-6 border border-gray-800">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          Recent Transactions
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-separate border-spacing-y-2 overflow-x-scroll">
            <thead>
              <tr className="text-gray-300 text-sm uppercase tracking-wide">
                <th className="px-4 py-3 text-left">S.No</th>
                <th className="px-4 py-3 text-left">Timestamp</th>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Sale Type</th>
                <th className="px-4 py-3 text-left">Payment Type</th>
                <th className="px-4 py-3 text-left">Tokens Purchased</th>
                <th className="px-4 py-3 text-left">USD Value</th>
                <th className="px-4 py-3 text-left">Hash</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((tx, idx) => (
                <tr
                  key={tx.id}
                  className="bg-gray-800 hover:bg-gray-700 transition rounded-xl"
                >
                  <td className="px-4 py-3">{idx + 1}</td>
                  <td className="px-4 py-3 text-gray-400">{tx.created_at}</td>
                  <td className="px-4 py-3 font-medium text-white">{tx.address?.substring(0, 5)}...</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs rounded-lg bg-amber-500/20 text-amber-400 font-semibold">
                      {tx.sale_type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-gray-300">{tx.payment_type}</td>
                  <td className="px-4 py-3 font-mono text-gray-300">
                    {tx.ptc_tokens ? parseFloat(tx.ptc_tokens).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'} {tokenSymbol}
                  </td>
                  <td className="px-4 py-3 font-semibold text-emerald-400">
                    ${tx.usd_value_of_crypto ? parseFloat(tx.usd_value_of_crypto).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`https://testnet.bscscan.com/tx/${tx.trans_hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="px-2 py-1 text-xs rounded bg-blue-500/20 text-blue-400 font-mono cursor-pointer hover:bg-blue-500/30 transition">
                        {tx.trans_hash?.substring(0, 10)}...
                      </span>
                    </a>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
