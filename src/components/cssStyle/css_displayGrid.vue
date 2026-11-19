<template>
    <div class="grid-demo">
        <div class="grid-item">1</div>
        <div class="grid-item">2</div>
        <div class="grid-item">3</div>
        <div class="grid-item">4</div>
    </div>
    <h5>display：grid (3fr)</h5>
    <section>
        <div class="section_grid">
            <div>grid1</div>
            <div>grid2</div>
            <div>grid3</div>
        </div>
    </section>
    <h5>display：grid (3fr)+div(300px)</h5>
    <section class="section_grid_columns">
        <div class="left_columns">
            <div>columns1+height:45vh;</div>
            <div>columns2+height:45vh;</div>
            <div>columns3+height:45vh;</div>
        </div>
        <div class="right_columns">columns4+width:300px</div>

    </section>
</template>

<style scoped>
.grid-demo {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.grid-item {
    display: grid;
    place-items: center;
    min-height: 80px;
    border-radius: 8px;
    background: #42b883;
    color: #fff;
    font-weight: bold;
}

.section_grid {
    display: grid;
    gap: 6px;
    min-height: 0;
    grid-template-columns: 1fr 1fr 1fr;
    /* grid-template-columns:repeat(3,1fr); */
    grid-template-rows: 1fr 1fr;
}

.section_grid div {
    border: 1px solid gray;
    background: #f59f9f;
}

.section_grid_columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 300px;
    background: gray;
    height:45vh;
}

.left_columns {
    background: #f9dada;
    display: grid;
    gap: 3px;
    min-height:0;/* 看板配置 */  /* 看板配置 最外面height: 100%;*/
    grid-template-columns: repeat(3, 1fr);

}

.left_columns div {
    display: flex;
    flex-direction: column;
    border: 1px solid #ccc;
}

.right_columns {
    border: 1px solid #ccc;
    background: #f5f5f5;
}
</style>
