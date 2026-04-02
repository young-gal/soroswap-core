use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, String, Vec, Symbol, token};

#[contracttype]
pub struct SwapParams {
    pub token_in: Address,
    pub token_out: Address,
    pub amount_in: i128,
    pub min_amount_out: i128,
    pub deadline: u64,
}

#[contracttype]
pub struct DexInfo {
    pub name: String,
    pub contract_id: Address,
    pub fee_rate: u32,
}

#[contract]
pub struct SoroswapCore;

#[contractimpl]
impl SoroswapCore {
    /// Initialize the core contract
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&Symbol::new(&env, "initialized")) {
            panic!("already initialized");
        }
        
        env.storage().instance().set(&Symbol::new(&env, "admin"), &admin);
        env.storage().instance().set(&Symbol::new(&env, "initialized"), &true);
    }

    /// Add a supported DEX
    pub fn add_dex(env: Env, dex_info: DexInfo) {
        let admin: Address = env.storage()
            .instance()
            .get(&Symbol::new(&env, "admin"))
            .expect("admin not set");
        
        admin.require_auth();
        
        let mut dexes: Vec<DexInfo> = env.storage()
            .instance()
            .get(&Symbol::new(&env, "dexes"))
            .unwrap_or(Vec::new(&env));
        
        dexes.push_back(dex_info);
        env.storage().instance().set(&Symbol::new(&env, "dexes"), &dexes);
    }

    /// Execute a swap
    pub fn swap(env: Env, caller: Address, params: SwapParams) -> i128 {
        // Verify deadline
        if env.ledger().timestamp() > params.deadline {
            panic!("transaction expired");
        }

        // Transfer tokens from caller to this contract
        token::Client::new(&env, &params.token_in)
            .transfer(&caller, &env.current_contract_address(), &params.amount_in);

        // Simple swap logic (in production, this would route through DEXes)
        let output_amount = params.amount_in * 95 / 100; // 5% fee/slippage

        // Verify minimum output
        if output_amount < params.min_amount_out {
            panic!("insufficient output amount");
        }

        // Transfer output tokens to caller
        token::Client::new(&env, &params.token_out)
            .transfer(&env.current_contract_address(), &caller, &output_amount);

        output_amount
    }

    /// Get all supported DEXes
    pub fn get_dexes(env: Env) -> Vec<DexInfo> {
        env.storage()
            .instance()
            .get(&Symbol::new(&env, "dexes"))
            .unwrap_or(Vec::new(&env))
    }
}
