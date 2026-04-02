use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, String, Vec, Symbol, token};

#[contracttype]
pub struct DexInfo {
    pub name: String,
    pub contract_id: Address,
    pub fee_rate: u32,
}

#[contracttype]
pub struct SwapRoute {
    pub dexes: Vec<Address>,
    pub amounts: Vec<i128>,
    pub expected_output: i128,
    pub total_fee: i128,
}

#[contracttype]
pub struct SwapParams {
    pub token_in: Address,
    pub token_out: Address,
    pub amount_in: i128,
    pub min_amount_out: i128,
    pub deadline: u64,
}

#[contract]
pub struct SoroswapAggregator;

#[contractimpl]
impl SoroswapAggregator {
    /// Initialize the aggregator with supported DEXes
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&Symbol::new(&env, "initialized")) {
            panic!("already initialized");
        }
        
        env.storage().instance().set(&Symbol::new(&env, "admin"), &admin);
        env.storage().instance().set(&Symbol::new(&env, "initialized"), &true);
        env.storage().instance().set(&Symbol::new(&env, "dexes"), &Vec::new(&env));
    }

    /// Add a supported DEX
    pub fn add_dex(env: Env, dex_info: DexInfo) {
        Self::require_admin(&env);
        
        let mut dexes: Vec<DexInfo> = env.storage()
            .instance()
            .get(&Symbol::new(&env, "dexes"))
            .unwrap_or(Vec::new(&env));
        
        dexes.push_back(dex_info);
        env.storage().instance().set(&Symbol::new(&env, "dexes"), &dexes);
    }

    /// Remove a supported DEX
    pub fn remove_dex(env: Env, dex_contract_id: Address) {
        Self::require_admin(&env);
        
        let mut dexes: Vec<DexInfo> = env.storage()
            .instance()
            .get(&Symbol::new(&env, "dexes"))
            .unwrap_or(Vec::new(&env));
        
        let mut new_dexes = Vec::new(&env);
        for dex in dexes.iter() {
            if dex.contract_id != dex_contract_id {
                new_dexes.push_back(dex);
            }
        }
        
        env.storage().instance().set(&Symbol::new(&env, "dexes"), &new_dexes);
    }

    /// Get all supported DEXes
    pub fn get_dexes(env: Env) -> Vec<DexInfo> {
        env.storage()
            .instance()
            .get(&Symbol::new(&env, "dexes"))
            .unwrap_or(Vec::new(&env))
    }

    /// Find the best swap route across multiple DEXes
    pub fn find_best_route(env: Env, params: SwapParams) -> SwapRoute {
        let dexes = Self::get_dexes(env.clone());
        let mut best_route: Option<SwapRoute> = None;
        let mut best_output = 0i128;

        // Simple routing logic - check each DEX individually
        // In a real implementation, this would include multi-hop routing
        for dex_info in dexes.iter() {
            let route = Self::calculate_single_dex_route(
                env.clone(),
                params.clone(),
                dex_info.contract_id.clone(),
                dex_info.fee_rate,
            );
            
            if route.expected_output > best_output {
                best_output = route.expected_output;
                best_route = Some(route);
            }
        }

        best_route.unwrap_or_else(|| SwapRoute {
            dexes: Vec::new(&env),
            amounts: Vec::new(&env),
            expected_output: 0,
            total_fee: 0,
        })
    }

    /// Execute a swap using the specified route
    pub fn execute_swap(env: Env, caller: Address, params: SwapParams, route: SwapRoute) {
        // Verify deadline
        if env.ledger().timestamp() > params.deadline {
            panic!("transaction expired");
        }

        // Verify minimum output
        if route.expected_output < params.min_amount_out {
            panic!("insufficient output amount");
        }

        // Transfer tokens from caller to this contract
        token::Client::new(&env, &params.token_in)
            .transfer(&caller, &env.current_contract_address(), &params.amount_in);

        // Execute swaps through each DEX in the route
        let mut current_amount = params.amount_in;
        for (i, dex_contract) in route.dexes.iter().enumerate() {
            let swap_amount = route.amountes.get(i as u32).unwrap_or(&current_amount);
            
            // Call DEX contract to perform swap
            // This would be implemented based on the specific DEX interface
            current_amount = Self::call_dex_swap(env.clone(), dex_contract, &params, *swap_amount);
        }

        // Transfer final output to caller
        token::Client::new(&env, &params.token_out)
            .transfer(&env.current_contract_address(), &caller, &current_amount);
    }

    /// Get quote for a swap without executing it
    pub fn get_quote(env: Env, params: SwapParams) -> SwapRoute {
        Self::find_best_route(env, params)
    }

    // Helper functions

    fn require_admin(env: &Env) {
        let admin: Address = env.storage()
            .instance()
            .get(&Symbol::new(env, "admin"))
            .expect("admin not set");
        
        admin.require_auth();
    }

    fn calculate_single_dex_route(
        env: Env,
        params: SwapParams,
        dex_contract: Address,
        fee_rate: u32,
    ) -> SwapRoute {
        // Simplified calculation - in reality this would query the DEX for actual rates
        let estimated_output = Self::estimate_dex_output(env.clone(), &dex_contract, &params);
        let fee = (params.amount_in * fee_rate as i128) / 10000; // fee_rate is in basis points
        
        SwapRoute {
            dexes: Vec::from_array(&env, [dex_contract]),
            amounts: Vec::from_array(&env, [params.amount_in]),
            expected_output: estimated_output - fee,
            total_fee: fee,
        }
    }

    fn estimate_dex_output(env: Env, dex_contract: &Address, params: &SwapParams) -> i128 {
        // This would call the DEX contract to get a quote
        // For now, return a simple estimate
        params.amount_in * 95 / 100 // Assume 5% price impact
    }

    fn call_dex_swap(
        env: Env,
        dex_contract: &Address,
        params: &SwapParams,
        amount: i128,
    ) -> i128 {
        // This would call the actual DEX swap function
        // For now, return a simple estimate
        amount * 95 / 100
    }
}
