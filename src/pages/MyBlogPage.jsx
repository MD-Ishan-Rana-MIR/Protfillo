import React from 'react';
import Layout from "../component/layout/Layout.jsx";
import MyBlog from "../component/MyBlog.jsx";

const MyBlogPage = () => {
    return (
        <div>
            <Layout>
                <MyBlog/>
            </Layout>
        </div>
    );
};

export default MyBlogPage;