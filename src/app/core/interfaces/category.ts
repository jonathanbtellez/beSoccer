export interface Category {
    id:            string;
    league_id:     string;
    order:         number;
    year:          string;
    c_pending:     string;
    alias:         string;
    shortName:     string;
    logo:          string;
    c_playing:     string;
    c_recent:      string;
    c_played:      string;
    c_future:      string;
    c_past:        string;
    start_date:    Date;
    end_date:      Date;
    troncal:       string;
    official:      string;
    cat:           string;
    ctype:         string;
    level:         string;
    name:          string;
    country:       string;
    continent:     string;
    current_round: string;
    total_group:   string;
    total_rounds:  string;
    end:           string;
    cat_level:     string;
    flag:          string;
    logo_png:      string;
    phase:         string;
    playoff:       number;
    group_code:    number;
    legend:        { [key: string]: string };
    legend_dict:   LegendDict[];
}


export interface CategoryResponse {
    category: Category[]
}

export interface LegendDict {
    pos:   number;
    title: string;
}
