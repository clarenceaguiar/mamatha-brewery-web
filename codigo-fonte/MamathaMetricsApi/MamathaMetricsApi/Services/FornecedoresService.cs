using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class FornecedoresService
{
    private readonly IMongoCollection<FornecedorDto> _fornecedoresCollection;
    public FornecedoresService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _fornecedoresCollection = mongoDatabase.GetCollection<FornecedorDto>(mamathaMetricsDatabaseSettings.Value.FornecedoresCollectionName);
    }
    public async Task<List<FornecedorDto>> GetAsync() =>
        await _fornecedoresCollection.Find(_ => true).ToListAsync();
    public async Task<FornecedorDto?> GetAsync(string id) =>
        await _fornecedoresCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(FornecedorDto newFornecedor) =>
        await _fornecedoresCollection.InsertOneAsync(newFornecedor);
    public async Task UpdateAsync(string id, FornecedorDto updatedFornecedor) =>
        await _fornecedoresCollection.ReplaceOneAsync(x => x.Id == id, updatedFornecedor);
    public async Task RemoveAsync(string id) =>
        await _fornecedoresCollection.DeleteOneAsync(x => x.Id == id);

}
