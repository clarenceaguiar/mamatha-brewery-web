using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class ProdutosService
{
    private readonly IMongoCollection<ProdutoDto> _produtosCollection;
    public ProdutosService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _produtosCollection = mongoDatabase.GetCollection<ProdutoDto>(mamathaMetricsDatabaseSettings.Value.ProdutosCollectionName);
    }
    public async Task<List<ProdutoDto>> GetAsync() =>
        await _produtosCollection.Find(_ => true).ToListAsync();
    public async Task<ProdutoDto?> GetAsync(string id) =>
        await _produtosCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(ProdutoDto newProduto) =>
        await _produtosCollection.InsertOneAsync(newProduto);
    public async Task UpdateAsync(string id, ProdutoDto updatedProduto) =>
        await _produtosCollection.ReplaceOneAsync(x => x.Id == id, updatedProduto);
    public async Task RemoveAsync(string id) =>
        await _produtosCollection.DeleteOneAsync(x => x.Id == id);

}
