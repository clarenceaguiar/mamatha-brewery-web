using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class DespesasService
{
    private readonly IMongoCollection<DespesaDto> _despesasCollection;
    public DespesasService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _despesasCollection = mongoDatabase.GetCollection<DespesaDto>(mamathaMetricsDatabaseSettings.Value.DespesasCollectionName);
    }
    public async Task<List<DespesaDto>> GetAsync() =>
        await _despesasCollection.Find(_ => true).ToListAsync();
    public async Task<DespesaDto?> GetAsync(string id) =>
        await _despesasCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(DespesaDto newDespesa) =>
        await _despesasCollection.InsertOneAsync(newDespesa);
    public async Task UpdateAsync(string id, DespesaDto updatedDespesa) =>
        await _despesasCollection.ReplaceOneAsync(x => x.Id == id, updatedDespesa);
    public async Task RemoveAsync(string id) =>
        await _despesasCollection.DeleteOneAsync(x => x.Id == id);

}
