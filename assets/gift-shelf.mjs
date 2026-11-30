// Each completed ribbon colour opens one additional tray compartment.
export function shelfCapacity(keys, collected, capacity) {
 return keys ? capacity - keys.filter(type => !(collected[type] >= 3)).length : capacity;
}
