import { storage } from "./db-storage";

export async function seedEmergencyServices() {
  try {
    const existing = await storage.getEmergencyServices();
    
    if (!existing || existing.length === 0) {
      console.log("ℹ️ No emergency services found. Services should be seeded from database.");
    } else {
      console.log(`✅ Emergency services loaded (${existing.length} services)`);
    }
  } catch (error) {
    console.warn("⚠️ Note: Emergency services may need to be seeded manually", error);
  }
}
