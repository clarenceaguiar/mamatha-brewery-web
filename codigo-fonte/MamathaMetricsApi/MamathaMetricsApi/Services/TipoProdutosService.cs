using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class TipoProdutosService
{
    private readonly IMongoCollection<TipoProdutoDto> _tipoprodutosCollection;
    public TipoProdutosService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _tipoprodutosCollection = mongoDatabase.GetCollection<TipoProdutoDto>(mamathaMetricsDatabaseSettings.Value.TipoProdutosCollectionName);
    }
    public async Task<List<TipoProdutoDto>> GetAsync() =>
        await _tipoprodutosCollection.Find(_ => true).ToListAsync();
    public async Task<TipoProdutoDto?> GetAsync(string id) =>
        await _tipoprodutosCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(TipoProdutoDto newTipoProduto) =>
        await _tipoprodutosCollection.InsertOneAsync(newTipoProduto);
    public async Task UpdateAsync(string id, TipoProdutoDto updatedTipoProduto) =>
        await _tipoprodutosCollection.ReplaceOneAsync(x => x.Id == id, updatedTipoProduto);
    public async Task RemoveAsync(string id) =>
        await _tipoprodutosCollection.DeleteOneAsync(x => x.Id == id);

}
