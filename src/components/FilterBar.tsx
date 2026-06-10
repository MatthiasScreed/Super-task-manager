import type {Filter} from "../models/Task.ts";

interface FilterBarProps {
    activeFilter: Filter;
    onFilterChange: (filter: Filter) => void;
    activeCount: number;
    completedCount: number;
    onClearCompleted: () => void;
}

const FILTERS: {label: string; value: Filter}[] = [
    {label: "Toutes", value: "all"},
    {label: "Actives", value: "active"},
    {label: "Terminées", value: "completed"},
];

function FilterBar({
    activeFilter,
    onFilterChange,
    activeCount,
    completedCount,
    onClearCompleted,
                   }: FilterBarProps) {
    return (
        <div className="filter-bar">
            <span className="filter-count">
                {activeCount} tâche{activeCount !== 1 ? "s" : ""} restante{activeCount !== 1 ? "s" : ""}
            </span>

            <div className="filter-buttons">
                {FILTERS.map(({label, value}) => (
                    <button
                        key={value}
                        className={`btn btn-filter ${activeFilter === value ? "active" : ""}`}
                        onClick={() => onFilterChange(value)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {completedCount > 0 && (
                <button className="btn btn-clear-completed" onClick={onClearCompleted}>
                    Effacer terminée ({completedCount})
                </button>
            )}
        </div>
    );
}

export default FilterBar;