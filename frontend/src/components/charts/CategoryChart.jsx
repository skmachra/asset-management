import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

const CategoryChart = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={data} dataKey="count" nameKey="name" />
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default CategoryChart;
