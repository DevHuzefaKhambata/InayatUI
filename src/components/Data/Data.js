import React from "react";
import "./Data.css";

class CapacityDashboard extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // Building info
      buildingInfo: {
        name: "Total Rooms",
        roomsCount: 1250,
      },

      // Building capacity breakdown data (NEW)
      buildingCapacityList: [
        {
          id: 1,
          building: "Amatullah",
          rooms: 10,
          totalCapacity: 100,
          allotted: 50,
          pending: 50,
        },
        {
          id: 2,
          building: "Hussaini",
          rooms: 23,
          totalCapacity: 250,
          allotted: 100,
          pending: 150,
        },
        {
          id: 3,
          building: "Fatemi",
          rooms: 1,
          totalCapacity: 5,
          allotted: 5,
          pending: 0,
        },
        {
          id: 4,
          building: "Fakhri",
          rooms: 22,
          totalCapacity: 23,
          allotted: 22,
          pending: 1,
        },
        {
          id: 5,
          building: "Raihaan",
          rooms: 14,
          totalCapacity: 222,
          allotted: 220,
          pending: 2,
        },
        {
          id: 6,
          building: "Mohammedi",
          rooms: 15,
          totalCapacity: 100,
          allotted: 50,
          pending: 50,
        },
        {
          id: 7,
          building: "Batul",
          rooms: 32,
          totalCapacity: 245,
          allotted: 200,
          pending: 45,
        },
        {
          id: 8,
          building: "Zahra",
          rooms: 54,
          totalCapacity: 786,
          allotted: 780,
          pending: 6,
        },
        {
          id: 9,
          building: "Mariya",
          rooms: 64,
          totalCapacity: 340,
          allotted: 300,
          pending: 40,
        },
        {
          id: 10,
          building: "Fatema",
          rooms: 22,
          totalCapacity: 230,
          allotted: 200,
          pending: 30,
        },
      ],

      // Raza details data
      razaDetails: {
        razaGrantedWithAccom: { available: 500 },
        razaGrantedOwnAccom: { available: 200 },
        hrCountWithAccom: { available: 100 },
        hrCountOwnAccom: { available: 100 },
        totalallocated:{available : 400},
        pendingallocation :{available: 100},
      },

      // Idara details data
      idaraList: [
        { id: 1, name: "Q.A", totalCapacity: 50, allotted: 42, pending: 8 },
        {
          id: 2,
          name: "BAITE E ZAINY",
          totalCapacity: 35,
          allotted: 30,
          pending: 5,
        },
        { id: 3, name: "UMMAL", totalCapacity: 28, allotted: 24, pending: 4 },
        {
          id: 4,
          name: "MAIDS",
          totalCapacity: 32,
          allotted: 28,
          pending: 4,
        },
        {
          id: 5,
          name: "MOALLIM",
          totalCapacity: 25,
          allotted: 21,
          pending: 4,
        },
        { id: 6, name: "JAMEA", totalCapacity: 30, allotted: 25, pending: 5 },
        {
          id: 7,
          name: "KOTHAR",
          totalCapacity: 22,
          allotted: 18,
          pending: 4,
        },
        { id: 8, name: "FIZ", totalCapacity: 18, allotted: 15, pending: 3 },
      ],

      // Filter state
      selectedIdara: "all",
      searchQuery: "",
      // Raza filter state
      selectedRaza: "all",
      razaSearchQuery: "",
    };
  }

  // Handle idara filter change
  handleIdaraFilterChange = (e) => {
    this.setState({ selectedIdara: e.target.value });
  };

  // Handle search input change
  handleSearchChange = (e) => {
    this.setState({ searchQuery: e.target.value });
  };
  // Handle raza filter change
  handleRazaFilterChange = (e) => {
    this.setState({ selectedRaza: e.target.value });
  };

  // Handle raza search change
  handleRazaSearchChange = (e) => {
    this.setState({ razaSearchQuery: e.target.value });
  };

  // Get filtered idara list
  getFilteredIdaraList = () => {
    const { idaraList, selectedIdara, searchQuery } = this.state;

    let filtered = idaraList;

    // Filter by selected idara
    if (selectedIdara !== "all") {
      filtered = filtered.filter((idara) => idara.name === selectedIdara);
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      filtered = filtered.filter((idara) =>
        idara.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    return filtered;
  };

  // Calculate totals for building capacity
  calculateBuildingTotals = () => {
    const { buildingCapacityList } = this.state;

    return buildingCapacityList.reduce(
      (acc, building) => {
        acc.totalCapacity += building.totalCapacity;
        acc.allotted += building.allotted;
        acc.pending += building.pending;
        return acc;
      },
      { totalCapacity: 0, allotted: 0, pending: 0 },
    );
  };

  render() {
    const { buildingInfo, razaDetails, idaraList, buildingCapacityList } =
      this.state;
    const filteredIdaraList = this.getFilteredIdaraList();
    const buildingTotals = this.calculateBuildingTotals();
    const razaList = [
      {
        id: 1,
        key: "razaGrantedWithAccom",
        label: "Total Raza Granted with Accommodation",
        ...razaDetails.razaGrantedWithAccom,
      },
      {
        id: 2,
        key: "razaGrantedOwnAccom",
        label: "Total Raza Granted Own Accommodation",
        ...razaDetails.razaGrantedOwnAccom,
      },
      {
        id: 3,
        key: "hrCountWithAccom",
        label: "HR Count with Accommodation",
        ...razaDetails.hrCountWithAccom,
      },
      {
        id: 4,
        key: "hrCountOwnAccom",
        label: "HR Count Own Accommodation",
        ...razaDetails.hrCountOwnAccom,
      },
      {
        id: 5,
        key: "totalallocated",
        label: "Total Allocated",
        ...razaDetails.totalallocated,
      },
      {
        id: 6,

        key: "pendingallocation",
        label: "Pending Allocation",
        ...razaDetails.pendingallocation,
      },
    ];

    const filteredRazaList = razaList.filter((item) => {
      const matchesFilter =
        this.state.selectedRaza === "all" ||
        item.key === this.state.selectedRaza;

      const matchesSearch = item.label
        .toLowerCase()
        .includes(this.state.razaSearchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });

    return (
      <div className="capacity-dashboard">
        {/* TOP SECTION - FULL WIDTH */}
        <div className="dashboard-header">
          <div className="header-content"></div>
        </div>

        {/* Building Info Section */}
        {/* <div className="building-info-section">
          <div className="info-card">
            <div className="info-item">
              <span className="info-label">Building</span>
              <span className="info-value">{buildingInfo.name}</span>
            </div>
            <div className="info-divider"></div>
            <div className="info-item">
              <span className="info-label">Rooms Count</span>
              <span className="info-value">{buildingInfo.roomsCount}</span>
            </div>
            <div className="info-divider"></div>
            <div className="info-item">
              {/* <span className="info-label">Total Capacity</span>
              <span className="info-value capacity-highlight">
                {buildingInfo.totalCapacity}
              </span> */}
        {/* </div>
          </div>
        </div> */}

        <div className="main-content">
          <div className="left-panel">
            <div className="additional-info-card card">
              <h2 className="card-title">Total Rooms Count - </h2>

              {/* Building Capacity Table */}
              <div className="building-capacity-table">
                {/* Table Header */}
                <div className="capacity-table-header">
                  <div className="capacity-col building-col">Building</div>
                  <div className="capacity-col rooms-col">Rooms</div>
                  <div className="capacity-col-group">
                    <div className="capacity-group-title">Capacity</div>
                    <div className="capacity-subcols">
                      <div className="capacity-subcol total-col">Total</div>
                      <div className="capacity-subcol allotted-col">
                        Allotted
                      </div>
                      <div className="capacity-subcol pending-col">Pending</div>
                    </div>
                  </div>
                </div>

                {/* Table Body - Scrollable */}
                <div className="capacity-table-body">
                  {buildingCapacityList.map((building) => (
                    <div key={building.id} className="capacity-table-row">
                      <div className="capacity-col building-col">
                        {building.id} {building.building}
                      </div>
                      <div className="capacity-col rooms-col">
                        {building.rooms}
                      </div>
                      <div className="capacity-col-group">
                        <div className="capacity-subcols">
                          <div className="capacity-subcol total-col">
                            <span className="capacity-value total-value">
                              {building.totalCapacity}
                            </span>
                          </div>
                          <div className="capacity-subcol allotted-col">
                            <span className="capacity-value allotted-value">
                              {building.allotted}
                            </span>
                          </div>
                          <div className="capacity-subcol pending-col">
                            <span className="capacity-value pending-value">
                              {building.pending}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total Summary */}
                {/* TOTAL ROW */}
                <div className="capacity-table-row total-row">
                  <div className="capacity-col building-col total-label">
                    Total Capacity
                  </div>
                  <div className="capacity-col rooms-col"></div>

                  <div className="capacity-col-group">
                    <div className="capacity-subcols">
                      <div className="capacity-subcol total-col">
                        <span className="capacity-value total-value">
                          {buildingTotals.totalCapacity}
                        </span>
                      </div>
                      <div className="capacity-subcol allotted-col">
                        <span className="capacity-value allotted-value">
                          {buildingTotals.allotted}
                        </span>
                      </div>
                      <div className="capacity-subcol pending-col">
                        <span className="capacity-value pending-value">
                          {buildingTotals.pending}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="capacity-legend">
                  <div className="legend-item">
                    <span className="legend-indicator total-indicator"></span>
                    <span className="legend-text">Total Capacity</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-indicator allotted-indicator"></span>
                    <span className="legend-text">Allotted</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-indicator pending-indicator"></span>
                    <span className="legend-text">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - 50% - RAZA & IDARA DETAILS */}
          <div className="right-panel">
            {/* TOP 50% - RAZA DETAILS */}
            <div className="raza-details-card card">
              {/* <h2 className="card-title">Raza Details</h2> */}

              {/* Filters */}
              {/* <div className="filters-section">
                <div className="filter-group">
                  <label>Filter by Category:</label>
                  <select
                    className="filter-select"
                    value={this.state.selectedRaza}
                    onChange={this.handleRazaFilterChange}
                  >
                    <option value="all">All Categories</option>
                    {razaList.map((item) => (
                      <option key={item.id} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>Search:</label>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search raza category..."
                    value={this.state.razaSearchQuery}
                    onChange={this.handleRazaSearchChange}
                  />
                </div>
              </div> */}

              <div className="raza-content">
                {/* Header
                <div className="raza-row header-row">
                  {/* <div className="raza-label">Category</div>
                  <div className="raza-value total">Total</div> */}
                {/* <div className="raza-value allotted">Allotted</div>
                  <div className="raza-value available">Available</div> */}
                {/* </div> */}

                {/* Rows */}
                {filteredRazaList.length > 0 ? (
                  filteredRazaList.map((item) => (
                    <div key={item.id} className="raza-row">
                      <div className="raza-label">{item.label}</div>
                      <div className="raza-value total">{item.total}</div>
                      <div className="raza-value allotted">{item.allotted}</div>
                      <div
                        className={`raza-value ${
                          item.key === "pendingallocation"
                            ? "pendingallocation"
                            : item.key === "totalallocated"
                              ? "totalallocated"
                              : "available"
                        }`}
                      >
                        {item.available}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results">No raza details found</div>
                )}
              </div>
            </div>

            <div className="idara-details-card card">
              {/* <h2 className="card-title">Idara Details</h2> */}

              {/* Filters */}
              <div className="filters-section">
                <div className="filter-group">
                  {/* <label htmlFor="idara-filter">Filter by Idara:</label> */}
                  <select
                    id="idara-filter"
                    className="filter-select"
                    value={this.state.selectedIdara}
                    onChange={this.handleIdaraFilterChange}
                  >
                    <option value="all">All Idaras</option>
                    {idaraList.map((idara) => (
                      <option key={idara.id} value={idara.name}>
                        {idara.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  {/* <label htmlFor="search-input">Search:</label> */}
                  <input
                    id="search-input"
                    type="text"
                    className="search-input"
                    placeholder="Search idara name..."
                    value={this.state.searchQuery}
                    onChange={this.handleSearchChange}
                  />
                </div>
              </div>

              {/* Idara List */}
              <div className="idara-list">
                {/* Header Row */}
                <div className="idara-row header-row">
                  <div className="idara-name">Idara Name</div>
                  <div className="idara-value total">Total</div>
                  <div className="idara-value allotted">Allotted</div>
                  <div className="idara-value pending">Pending</div>
                </div>

                {/* Data Rows */}
                <div className="idara-data-rows">
                  {filteredIdaraList.length > 0 ? (
                    filteredIdaraList.map((idara) => (
                      <div key={idara.id} className="idara-row">
                        <div className="idara-name">{idara.name}</div>
                        <div className="idara-value total">
                          {idara.totalCapacity}
                        </div>
                        <div className="idara-value allotted">
                          {idara.allotted}
                        </div>
                        <div className="idara-value pending">
                          {idara.pending}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-results">
                      No idaras found matching your criteria
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default CapacityDashboard;
