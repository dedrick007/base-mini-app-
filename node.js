from web3 import Web3

# Base RPC
RPC_URL = "https://mainnet.base.org"

# Connect
w3 = Web3(Web3.HTTPProvider(RPC_URL))

if not w3.is_connected():
    raise Exception("Failed to connect to Base")

def get_transaction_count(address):
    try:
        checksum_address = Web3.to_checksum_address(address)
        
        # This is the number of transactions sent (nonce)
        tx_count = w3.eth.get_transaction_count(checksum_address)

        return tx_count

    except Exception as e:
        print(f"Error: {e}")
        return None


# Example
if __name__ == "__main__":
    wallet = "0xYourWalletAddressHere"
    count = get_transaction_count(wallet)

    print(f"Transaction count: {count}")
