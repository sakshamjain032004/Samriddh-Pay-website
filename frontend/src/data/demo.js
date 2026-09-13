// Central image asset references (Unsplash — Indian agriculture & rural commerce).
export const IMG = {
  heroFarmer: "https://images.unsplash.com/photo-1696371269777-88d1ce71642c?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  farmerPortrait: "https://images.unsplash.com/photo-1722925407220-b22e1ced9ee9?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  farmerPortrait2: "https://images.unsplash.com/photo-1595956481935-a9e254951d49?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  merchantStore: "https://images.unsplash.com/photo-1635907423563-bb17f3d05c70?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  merchantVeg: "https://images.unsplash.com/photo-1769598248746-52c80a614e46?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  fieldsAerial: "https://images.unsplash.com/photo-1788976865623-9e7abbda4d95?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  fields2: "https://images.unsplash.com/photo-1666545743813-e692fb2b2430?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
};

// -------- Demo data (clearly fictional; only used in Demo Mode) --------
export const FARMER_DEMO = {
  name: "Ramesh Kumar",
  summary: { total_paid: 12500, successful: 8, pending: 1, saved_merchants: 3 },
  payments: [
    { id: "d1", merchant_name: "Sharma Agri Store", amount: 2500, status: "Successful", created_at: "2025-09-12", reference: "SP4821904321" },
    { id: "d2", merchant_name: "Kisan Seeds", amount: 1200, status: "Successful", created_at: "2025-09-10", reference: "SP4820113987" },
    { id: "d3", merchant_name: "Agro Mart", amount: 850, status: "Pending", created_at: "2025-09-08", reference: "SP4819772210" },
    { id: "d4", merchant_name: "Green Fertilizers", amount: 3400, status: "Successful", created_at: "2025-09-05", reference: "SP4817650098" },
    { id: "d5", merchant_name: "Mandi Collection Centre", amount: 4550, status: "Successful", created_at: "2025-09-02", reference: "SP4815320771" },
  ],
};

export const MERCHANT_DEMO = {
  name: "Sharma Agri Store",
  summary: { todays_collection: 24500, total_collection: 486200, total_transactions: 156, successful: 142, pending_failed: 14 },
  activity: [
    { day: "Mon", amount: 18200 }, { day: "Tue", amount: 22400 }, { day: "Wed", amount: 19800 },
    { day: "Thu", amount: 26500 }, { day: "Fri", amount: 31200 }, { day: "Sat", amount: 28900 },
    { day: "Sun", amount: 24500 },
  ],
  transactions: [
    { id: "m1", customer_name: "Amit Verma", amount: 2300, status: "Successful", created_at: "2025-09-12T10:24:00", reference: "SP7712009431" },
    { id: "m2", customer_name: "Rakesh Singh", amount: 1200, status: "Successful", created_at: "2025-09-12T09:10:00", reference: "SP7712008820" },
    { id: "m3", customer_name: "Neha Traders", amount: 850, status: "Pending", created_at: "2025-09-11T18:45:00", reference: "SP7711920034" },
    { id: "m4", customer_name: "Priya Devi", amount: 3400, status: "Successful", created_at: "2025-09-11T14:02:00", reference: "SP7711880112" },
    { id: "m5", customer_name: "Sunil Yadav", amount: 640, status: "Failed", created_at: "2025-09-11T11:30:00", reference: "SP7711790443" },
    { id: "m6", customer_name: "Mohan Lal", amount: 5200, status: "Successful", created_at: "2025-09-10T16:20:00", reference: "SP7711650298" },
  ],
  requests: [
    { id: "r1", customer_name: "Deepak Fresh Produce", amount: 4200, status: "Awaiting", created_at: "2025-09-12" },
    { id: "r2", customer_name: "Kisan FPO Batch #24", amount: 18600, status: "Awaiting", created_at: "2025-09-11" },
  ],
  settlements: [
    { id: "s1", amount: 42800, bank: "•••• 4471", status: "Settled", created_at: "2025-09-12" },
    { id: "s2", amount: 38200, bank: "•••• 4471", status: "In Transit", created_at: "2025-09-11" },
    { id: "s3", amount: 51600, bank: "•••• 4471", status: "Settled", created_at: "2025-09-10" },
  ],
};
